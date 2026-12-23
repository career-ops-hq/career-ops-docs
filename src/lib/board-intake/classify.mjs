// @ts-nocheck -- copied from the career-ops core; checked there, not here.
// Decides what the company intake answers for each shared address, with no network:
// the same reading as career-ops (parseBoardUrl, boardIdentity, the other-host aliases)
// against the registry copy in known-boards.json.
import { notPublicReason, otherHostIdentities, readBoard } from './core/gap.mjs';
import { boardIdentity, inboxLineProblems } from './core/seeds/employers-validate.mjs';

export const MAX_URL = 300;

/**
 * Keeps only scheme, host and path: a query or a fragment can carry an email or a token.
 * @param {string} raw
 * @returns {string | null}
 */
export function sanitize(raw) {
  let u;
  try {
    u = new URL(String(raw).trim());
  } catch {
    return null;
  }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
  return `https://${u.hostname.toLowerCase()}${u.pathname}`.slice(0, MAX_URL);
}

/**
 * @param {string} raw
 * @param {{known: Record<string, string | 0>, aggregators: Set<string>}} ctx
 * @returns {{board: string, status: 'known' | 'saved' | 'unreadable' | 'not_accepted', name?: string, store?: string}}
 *   store: the address to keep, when this one is kept.
 */
export function classify(raw, { known, aggregators }) {
  const clean = sanitize(raw);
  const c = readBoard(String(raw).trim());
  if ('error' in c) return { board: String(raw).slice(0, MAX_URL), status: 'unreadable', ...(clean ? { store: clean } : {}) };
  const board = c.careers_url;
  const { careers_url: _, ...coords } = c;
  for (const id of [boardIdentity(c), ...otherHostIdentities(coords)]) {
    if (!(id in known)) continue;
    const name = known[id];
    return name === 0 ? { board, status: 'not_accepted', store: board } : { board, status: 'known', name };
  }
  let why = notPublicReason(coords);
  if (!why) {
    const line = { ats: coords.ats, ...(coords.region !== undefined ? { region: coords.region } : {}), board: coords.board,
      ...(coords.workday_host ? { workday_host: coords.workday_host } : {}), name: 'x' };
    if (inboxLineProblems(line, aggregators).length) why = 'line';
  }
  return { board, status: why ? 'not_accepted' : 'saved', store: board };
}
