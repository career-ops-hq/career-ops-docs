// The inbox owns the URL. The Worker receives only a digest of a stored
// URL and a digest of a new, unlinkable receipt. Never send request headers,
// addresses, browser identity or the caller's raw JSON to the Worker.
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

const digest = value => createHash('sha256').update(value).digest('hex');
const stages = new Set(['queued', 'finding', 'checking', 'branding', 'mapping', 'indexing',
  'publishing', 'empty', 'paused', 'excluded', 'review']);
const liveVersion = 'https://career-ops-map.vercel.app/map-version.json';

export function intakeBridge(env = process.env, request = fetch) {
  const origin = env.COMPANY_INTAKE_BRIDGE_URL;
  const gate = env.COMPANY_INTAKE_BRIDGE_GATE;
  const receiptKey = env.COMPANY_INTAKE_RECEIPT_KEY;
  // No preview or local link may wake up the production reader.
  if (env.VERCEL_ENV !== 'production' || env.COMPANY_INTAKE !== 'on' ||
      !/^https:\/\/career-ops-map-bridge-v1\.[a-z0-9-]+\.workers\.dev$/.test(origin || '') ||
      !/^[a-f0-9]{64}$/.test(gate || '') ||
      !/^[a-f0-9]{64}$/.test(receiptKey || '') || receiptKey === gate) return null;

  // Reject invented handles here before a poll can consume Worker or D1
  // capacity. The 32-character receipt fits the original browser contract.
  // Its two fixed-size fields are a random nonce and an authentication tag.
  // The Worker still decides whether the receipt exists and has expired.
  // Keep receipt validity independent of Worker bearer rotations.
  const ticketKey = createHmac('sha256', receiptKey).update('map/company-receipts/v1').digest();
  const tag = nonce => createHmac('sha256', ticketKey).update(nonce).digest().subarray(0, 12);
  function issued(ticket) {
    if (typeof ticket !== 'string' || !/^[\w-]{32}$/.test(ticket)) return false;
    const bytes = Buffer.from(ticket, 'base64url');
    return bytes.length === 24 && timingSafeEqual(bytes.subarray(12), tag(bytes.subarray(0, 12)));
  }

  async function send(operation, data, signal) {
    const response = await request(origin + '/v1/' + operation, {
      method: 'POST', credentials: 'omit', cache: 'no-store', redirect: 'error',
      headers: { Authorization: 'Bearer ' + gate, 'Content-Type': 'application/json' },
      body: JSON.stringify(data), signal,
    });
    if (response.status === 404) return null;
    if (!response.ok) throw Error('Receipt service unavailable');
    return response.json();
  }

  // A receipt cannot make a promise for an older or still warming edition.
  // Project only public fields, even if a future Worker sends more detail.
  async function project(ticket, data, signal) {
    if (!data) return null;
    if (stages.has(data.state)) return { ticket, state: data.state };
    if (data.state !== 'ready') return null;
    const { version, org, name, matches, countries, profile } = data;
    if (typeof version !== 'string' || !/^[a-z0-9-]{1,96}$/.test(version) ||
        typeof org !== 'string' || !/^[a-f0-9]{20}$/.test(org) ||
        typeof name !== 'string' || name.length > 150 || !name.trim() || /[<>\u0000-\u001f]|:\/\//.test(name) ||
        !Number.isSafeInteger(matches) || matches <= 0 ||
        !Number.isSafeInteger(countries) || countries < 0 || countries > 300 ||
        typeof profile?.path !== 'string' || profile.path.length > 256 ||
        !/^\/map\/company\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(profile.path) ||
        typeof profile.index !== 'string' || !/^\/map-assets\/[a-f0-9]{24}-companies\.json$/.test(profile.index)) return null;
    const waiting = { ticket, state: 'publishing' };
    try {
      const probe = await request(liveVersion, { signal, redirect: 'error', credentials: 'omit', cache: 'no-store' });
      if (!probe.ok) return waiting;
      const current = await probe.json();
      if (current.version !== version || current.companies !== profile.index) return waiting;
    } catch { return waiting; }
    const card = { path: profile.path, index: profile.index };
    if (typeof profile.logo === 'string' && /^\/map-assets\/[a-f0-9]{24}-logo\.webp$/.test(profile.logo) &&
        typeof profile.accent === 'string' && /^#[a-fA-F0-9]{6}$/.test(profile.accent) &&
        typeof profile.inset === 'boolean') {
      Object.assign(card, { logo: profile.logo, accent: profile.accent, inset: profile.inset });
    }
    return { ticket, state: 'ready', version, org, name, matches, countries, profile: card };
  }

  async function notify(url, signal) {
    const nonce = randomBytes(12);
    const ticket = Buffer.concat([nonce, tag(nonce)]).toString('base64url');
    const result = await send('receive', { ref: digest(url), digest: digest(ticket), channel: 'web' }, signal);
    if (!result?.ok) return null;
    // Leave unsupported careers pages as candidates. A second check in the
    // Studio resolves supported links or retains them for manual review.
    const progress = await project(ticket, result.progress, signal);
    return progress ? { ...progress, host: new URL(url).hostname } : null;
  }

  return {
    async receipt(url) {
      // Blob has already committed. A missing notification must not make
      // the person resubmit. The Studio can reconcile directly from Blob.
      try { return await notify(url, AbortSignal.timeout(2200)); }
      catch { return null; }
    },
    async signalBatch(urls) {
      // Run after the HTTP response, preserving the existing CLI deadline.
      // Send at most four requests for a full CLI submission. There is no
      // receipt to store when the client has no progress screen.
      const refs = [...new Set(urls)].map(digest);
      const budget = AbortSignal.timeout(12000);
      for (let n = 0; n < refs.length && !budget.aborted; n += 50) {
        try {
          await send('notice', { refs: refs.slice(n, n + 50) }, AbortSignal.any([budget, AbortSignal.timeout(2800)]));
        } catch { /* Reconciled by the inbox reader. */ }
      }
    },
    async progress(ticket) {
      if (!issued(ticket)) return null;
      const signal = AbortSignal.timeout(3500);
      return project(ticket, await send('progress', { digest: digest(ticket) }, signal), signal);
    },
  };
}
