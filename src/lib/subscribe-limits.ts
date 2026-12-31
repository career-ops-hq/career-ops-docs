import { createHash } from 'node:crypto';

// Limits for the confirmation email. The form is public, so without them anyone
// can use up the sending quota or fill someone else's inbox. Resend's own log is
// the record: nothing about the visitor is stored here. The per-IP limit lives in
// the Vercel firewall.

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

/** Below the 100 a day of Resend's free plan, and far above a normal day (1-5). */
export const MAX_SENDS_PER_DAY = 80;
export const MAX_SENDS_PER_ADDRESS_PER_DAY = 3;

/** How many rows of the log to read. Must be above MAX_SENDS_PER_DAY. */
export const SEND_LOG_SIZE = 100;

export type SentEmail = { to: string[] | string; created_at: string };

/** What the last 24 hours allow: `full` stops everyone, `enough` only this address. */
export function sendAllowance(
  log: readonly SentEmail[],
  email: string,
  now = Date.now(),
): 'ok' | 'enough' | 'full' {
  const recent = log.filter((e) => now - Date.parse(e.created_at) < DAY_MS);
  const own = recent.filter((e) => [e.to].flat().some((to) => to.toLowerCase() === email));
  const lastHour = own.some((e) => now - Date.parse(e.created_at) < HOUR_MS);
  if (lastHour || own.length >= MAX_SENDS_PER_ADDRESS_PER_DAY) return 'enough';
  return recent.length >= MAX_SENDS_PER_DAY ? 'full' : 'ok';
}

/** The log lags behind a burst, so simultaneous requests are stopped by Resend's
 *  idempotency key instead: one email per address and clock hour. The body has to
 *  be the same for the whole hour, hence `issuedAt` for the token. */
export function sendSlot(email: string, now = Date.now()) {
  const hour = Math.floor(now / HOUR_MS);
  const id = createHash('sha256').update(email).digest('hex');
  return { idempotencyKey: `confirm/${id}/${hour}`, issuedAt: (hour + 1) * HOUR_MS };
}

type SendResult = { error: { name: string } | null };

/** Sends once per slot. While another request holds the same key, the outcome is
 *  not known yet, so ask again instead of assuming that its email left. */
export async function sendOnce(send: () => Promise<SendResult>): Promise<string | null> {
  let name: string | undefined;
  for (let attempt = 0; attempt < 4; attempt++) {
    if (attempt) await new Promise((resolve) => setTimeout(resolve, 500));
    name = (await send()).error?.name;
    if (name !== 'concurrent_idempotent_requests') break;
  }
  // The key was already used with another body: this hour's email has left.
  return !name || name === 'invalid_idempotent_request' ? null : name;
}
