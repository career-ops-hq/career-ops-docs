// Company intake: career-ops (a list) and career-ops.org/map (one address) share the job
// boards the registry lacks. Each address gets one answer. What is kept is only the address,
// the hour it first arrived and its status: no network address, no user agent, no origin.
// Contract: product-ops spec of 2026-12-15 (punto de entrada de empresas).
import { after } from 'next/server';
import { intakeBridge } from '@/lib/board-intake/bridge.mjs';
import { createHash } from 'node:crypto';
import { head, put } from '@vercel/blob';
import { classify } from '@/lib/board-intake/classify.mjs';
import aggregatorList from '@/lib/board-intake/aggregator-domains.json';
import knownBoards from '@/lib/board-intake/known-boards.json';

export const runtime = 'nodejs';

const MAX_BYTES = 64 * 1024;
const MAX_BOARDS = 200;
// Previews share the store with production: they write apart, so a test never lands in the real list.
const PREFIX = process.env.VERCEL_ENV === 'production' ? 'company-intake' : 'company-intake-preview';
const ctx = {
  known: knownBoards as Record<string, string | 0>,
  aggregators: new Set(aggregatorList as string[]),
};

// Usage limit per network address, in this instance's memory only: never written anywhere.
const BURST = 10;
const PER_MINUTE = 10;
const buckets = new Map<string, { left: number; at: number }>();
function retryAfter(key: string): number {
  const now = Date.now();
  const old = buckets.get(key);
  const left = old ? Math.min(BURST, old.left + ((now - old.at) * PER_MINUTE) / 60000) : BURST;
  if (left < 1) return Math.max(1, Math.ceil(((1 - left) * 60) / PER_MINUTE));
  if (buckets.size >= 4096 && !old) buckets.delete(buckets.keys().next().value!);
  buckets.set(key, { left: left - 1, at: now });
  return 0;
}

const bad = (status: number, error: string) => Response.json({ error }, { status });

async function keep(url: string, status: string, firstAdded: string): Promise<void> {
  const pathname = `${PREFIX}/${createHash('sha256').update(url).digest('hex')}.json`;
  try {
    await put(pathname, JSON.stringify({ url, first_added: firstAdded, status }), {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: false,
      contentType: 'application/json',
    });
  } catch (err) {
    // Already kept: the first arrival stays as it was.
    if (await head(pathname).then(() => true, () => false)) return;
    throw err;
  }
}

export async function POST(req: Request) {
  if (process.env.COMPANY_INTAKE !== 'on') return Response.json({ paused: true });

  const ip = req.headers.get('x-real-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '';
  const wait = retryAfter(ip);
  if (wait) return new Response(JSON.stringify({ error: 'Slow down' }), {
    status: 429,
    headers: { 'Content-Type': 'application/json', 'Retry-After': String(wait) },
  });

  if (Number(req.headers.get('content-length') ?? 0) > MAX_BYTES) return bad(413, 'Too large');
  const text = await req.text();
  if (Buffer.byteLength(text) > MAX_BYTES) return bad(413, 'Too large');
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return bad(400, 'Invalid JSON');
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return bad(400, 'Send {"boards": [...]}');
  const keys = Object.keys(body);
  const boards = (body as { boards?: unknown }).boards;
  if (keys.length !== 1 || keys[0] !== 'boards' || !Array.isArray(boards) || boards.length === 0
    || !boards.every((b) => typeof b === 'string' && b.length > 0 && b.length <= 2048)) {
    return bad(400, 'Send {"boards": [...]} with nothing else');
  }
  if (boards.length > MAX_BOARDS) return bad(413, `At most ${MAX_BOARDS} addresses`);

  const results = boards.map((b) => classify(b, ctx));
  const hour = new Date();
  hour.setUTCMinutes(0, 0, 0);
  const firstAdded = hour.toISOString();

  const toKeep = new Map<string, string>();
  for (const r of results) if (r.store && !toKeep.has(r.store)) toKeep.set(r.store, r.status);
  const queue = [...toKeep];
  try {
    await Promise.all(Array.from({ length: Math.min(16, queue.length) }, async () => {
      for (let next = queue.shift(); next; next = queue.shift()) await keep(next[0], next[1], firstAdded);
    }));
  } catch {
    console.error('company intake: could not save');
    return bad(502, 'Could not save');
  }

  // Acknowledge durable storage first. Only the interactive Map asks for a
  // ticket. CLI clients keep their response shape, including for a single URL.
  const bridge = intakeBridge();
  const signals = [...toKeep].filter(([, status]) => status === 'saved' || status === 'unreadable')
    .map(([url]) => url);
  const interactive = results.length === 1 && req.headers.get('x-career-ops-receipt') === '1';
  const progress = bridge && interactive && signals.length === 1
    ? await bridge.receipt(signals[0]) : null;
  if (bridge && !interactive && signals.length) after(() => bridge.signalBatch(signals));

  const counts = { saved: 0, known: 0, unreadable: 0, not_accepted: 0 };
  for (const r of results) counts[r.status]++;
  return Response.json({
    results: results.map(({ board, status, name }) => {
      if (progress && status === 'saved') return { board, status, progress };
      if (progress && status === 'unreadable') {
        // The link is stored. Its board is still being identified. Keep
        // the HTTP status and original counts consistent with the CLI.
        return { board: signals[0], status, progress };
      }
      return name ? { board, status, name } : { board, status };
    }),
    ...counts,
  }, { headers: { 'Cache-Control': 'private, no-store' } });
}
