import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createHash } from 'node:crypto';
import { intakeBridge } from '../src/lib/board-intake/bridge.mjs';

const origin = 'https://career-ops-map-bridge-v1.fixture.workers.dev';
const settings = { VERCEL_ENV: 'production', COMPANY_INTAKE: 'on', COMPANY_INTAKE_BRIDGE_URL: origin,
  COMPANY_INTAKE_BRIDGE_GATE: 'a'.repeat(64), COMPANY_INTAKE_RECEIPT_KEY: 'c'.repeat(64) };
const hash = v => createHash('sha256').update(v).digest('hex');
const lead = 'https://jobs.example.org/careers';

test('previews, paused intake and untrusted endpoints have no bridge', () => {
  for (const change of [{ VERCEL_ENV: 'preview' }, { COMPANY_INTAKE: 'off' },
    { COMPANY_INTAKE_RECEIPT_KEY: '' }, { COMPANY_INTAKE_RECEIPT_KEY: settings.COMPANY_INTAKE_BRIDGE_GATE },
    { COMPANY_INTAKE_BRIDGE_GATE: '' }, { COMPANY_INTAKE_BRIDGE_URL: origin + '/foo' },
    { COMPANY_INTAKE_BRIDGE_URL: 'https://example.org' }]) {
    assert.equal(intakeBridge({ ...settings, ...change }), null);
  }
});

test('a web submission signals the same durable lead with independent receipts', async () => {
  const calls = [];
  const reader = intakeBridge(settings, async (url, opts) => {
    calls.push({ url, opts, data: JSON.parse(opts.body) });
    return Response.json(url.endsWith('/receive') ? { ok: true, progress: { state: 'queued', url: lead } }
      : { state: 'mapping', evidence: lead });
  });
  const a = await reader.receipt(lead), b = await reader.receipt(lead);
  assert.notEqual(a.ticket, b.ticket);
  assert.deepEqual(a, { state: 'queued', ticket: a.ticket, host: 'jobs.example.org' });
  assert.deepEqual(calls[0].data, { ref: hash(lead), digest: hash(a.ticket), channel: 'web' });
  assert.deepEqual(await reader.progress(a.ticket), { state: 'mapping', ticket: a.ticket });
  assert.deepEqual(calls[2].data, { digest: hash(a.ticket) });
  assert.equal(await reader.progress('invalid'), null);
  const tampered = (a.ticket.startsWith('A') ? 'B' : 'A') + a.ticket.slice(1);
  assert.equal(await reader.progress(tampered), null);
  assert.equal(await reader.progress('x'.repeat(32)), null);
  assert.equal(calls.length, 3);
  assert.equal(calls.length, 3);
  for (const { url, opts } of calls) {
    assert.ok(url === origin + '/v1/receive' || url === origin + '/v1/progress');
    assert.equal(opts.redirect, 'error');
    assert.equal(opts.credentials, 'omit');
    assert.equal(opts.cache, 'no-store');
    assert(!JSON.stringify(opts).includes(lead));
    assert(!JSON.stringify(opts).includes(a.ticket));
  }
});

test('200 distinct CLI entries use four bounded requests, one failed chunk does not block the rest', async () => {
  const entries = Array.from({ length: 200 }, (_, i) => lead + '/' + i);
  const chunks = [];
  const reader = intakeBridge(settings, async (url, opts) => {
    assert.equal(url, origin + '/v1/notice');
    chunks.push(JSON.parse(opts.body));
    if (chunks.length === 2) throw Error('offline');
    return Response.json({ ok: true });
  });
  await reader.signalBatch([...entries, ...entries]);
  assert.equal(chunks.length, 4);
  chunks.forEach((v, i) => assert.deepEqual(v, { refs: entries.slice(i * 50, (i + 1) * 50).map(hash) }));
});

test('a failed notification cannot turn a stored link into a failed submission', async () => {
  const reader = intakeBridge(settings, async () => { throw Error('offline'); });
  assert.equal(await reader.receipt(lead), null);
  const issuer = intakeBridge(settings, async () => Response.json({ ok: true, progress: { state: 'queued' } }));
  const issued = await issuer.receipt(lead);
  let lookups = 0;
  const missing = intakeBridge({ ...settings, COMPANY_INTAKE_BRIDGE_GATE: 'b'.repeat(64) }, async () => {
    lookups++;
    return new Response('', { status: 404 });
  });
  assert.equal(await missing.progress(issued.ticket), null);
  assert.equal(lookups, 1);
});

test('the delivery must be served by the current origin and only public fields can leave', async () => {
  const issuer = intakeBridge(settings, async () => Response.json({ ok: true, progress: { state: 'queued' } }));
  const { ticket } = await issuer.receipt(lead);
  const proof = { state: 'ready', name: 'Example Group', matches: 8, countries: 1, org: 'a'.repeat(20),
    version: 'a-r123', profile: { index: '/map-assets/' + 'b'.repeat(24) + '-companies.json',
      path: '/map/company/example-group' } };
  let version = 'b-r234', companies = null;
  const reader = intakeBridge(settings, async (url, opts) => {
    if (url === origin + '/v1/progress') {
      return Response.json({ ...proof, link: lead, profile: { ...proof.profile, token: ticket, logo: lead } });
    }
    assert.equal(url, 'https://career-ops-map.vercel.app/map-version.json');
    assert.equal(opts.headers, undefined);
    return Response.json({ version, companies });
  });
  assert.deepEqual(await reader.progress(ticket), { ticket, state: 'publishing' });
  version = proof.version;
  assert.deepEqual(await reader.progress(ticket), { ticket, state: 'publishing' });
  companies = proof.profile.index;
  assert.deepEqual(await reader.progress(ticket), { ticket, ...proof });
  proof.profile.path = 'https://example.org/link';
  assert.equal(await reader.progress(ticket), null);
});
