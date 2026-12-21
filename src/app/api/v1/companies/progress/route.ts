// Read-only receipt lookup. Never put the ticket in a query string, log,
// cache, cookie or analytics event. Each browser only knows its own ticket.
import { createHash } from 'node:crypto';
import { intakeBridge } from '@/lib/board-intake/bridge.mjs';

export const runtime = 'nodejs';
const unavailable = (status: number) => Response.json({ error: 'Unavailable' }, {
  status, headers: { 'Cache-Control': 'private, no-store' },
});

// Receipt reads can be more frequent than submissions. Keep a separate,
// bounded, in-memory budget so polling cannot exhaust the submission limit.
const polls = new Map<string, { started: number; count: number }>();
function allowed(req: Request) {
  const ip = req.headers.get('x-real-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '';
  const now = Date.now();
  const bucket = polls.get(ip);
  if (!bucket || now - bucket.started >= 60000) {
    if (!bucket && polls.size >= 4096) polls.delete(polls.keys().next().value!);
    polls.set(ip, { started: now, count: 1 });
    return true;
  }
  return ++bucket.count <= 90;
}

// Reject duplicate polls from concurrent tabs and rapid refreshes. Only store
// a digest and its time. Never reuse results or cache a response with a ticket.
const lastPoll = new Map<string, number>();
function admitTicket(ticket: string) {
  const key = createHash('sha256').update(ticket).digest('hex');
  const now = Date.now();
  const prior = lastPoll.get(key);
  if (prior !== undefined && now - prior < 800) return false;
  lastPoll.delete(key);
  if (lastPoll.size >= 4096) lastPoll.delete(lastPoll.keys().next().value!);
  lastPoll.set(key, now);
  return true;
}

async function ticketOf(req: Request): Promise<string | null> {
  if (!req.body || Number(req.headers.get('content-length')) > 256 || new URL(req.url).search ||
      !/^application\/json(?:\s*;\s*charset=utf-8)?$/i.test(req.headers.get('content-type') || '')) return null;
  const reader = req.body.getReader();
  const bytes = new Uint8Array(256);
  let length = 0;
  try {
    for (;;) {
      const row = await reader.read();
      if (row.done) break;
      if (row.value.length > bytes.length - length) {
        await reader.cancel();
        return null;
      }
      bytes.set(row.value, length);
      length += row.value.length;
    }
    const data = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes.subarray(0, length)));
    return data && Object.keys(data).length === 1 && typeof data.ticket === 'string' &&
      /^[\w-]{32}$/.test(data.ticket) ? data.ticket : null;
  } catch { return null; }
  finally { reader.releaseLock(); }
}

export async function POST(req: Request) {
  const bridge = intakeBridge();
  if (!bridge) return unavailable(404);
  if (!allowed(req)) return unavailable(429);
  const ticket = await ticketOf(req);
  if (!ticket) return unavailable(400);
  if (!admitTicket(ticket)) return unavailable(429);
  try {
    const progress = await bridge.progress(ticket);
    return progress ? Response.json({ progress }, { headers: { 'Cache-Control': 'private, no-store' } })
      : unavailable(404);
  } catch { return unavailable(503); }
}
