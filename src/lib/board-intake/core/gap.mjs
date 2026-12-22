// @ts-nocheck -- copied from the career-ops core; checked there, not here.
// Copied from career-ops employers-gap.mjs (branch local/compartir-200, dc49b0be5): only the
// pure parts the company intake needs. Keep them in step with the core.
import { parseBoardUrl } from './seeds/employers-import.mjs';

const UUID_REASON = 'id is a UUID, not a name';

/** @type {ReadonlyArray<[RegExp, string]>} */
export const NOT_PUBLIC_RULES = Object.freeze([
  [/referral/i, 'referral board (employees only)'],
  [/(internal(use)?only|internaluse|notexternal|employeesonly|employeeonly|staffonly)/i, 'internal board'],
  [/^internal|internal$/i, 'internal board'],
  [/(linkedin(jobs|limitedpostings|postings)?|liboard)$/i, 'copy of a board for LinkedIn'],
  [/[0-9a-f]{8}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{12}/i, UUID_REASON],
  [/^(example|placeholder|your-?company|acme|demo-?company|sample)([-_.]|$)/i, 'example or placeholder'],
]);

/**
 * Why a board is never public, or null.
 * @param {{ats: string, board: string}} coords
 */
export function notPublicReason(coords) {
  const slug = coords.ats === 'workday' ? coords.board.split('/')[0] : coords.board;
  // A Workday board is tenant/data center/site, and the site names the channel:
  // "LinkedIn", "RELX_LinkedIn_Jobs", "Internal_Careers", "relx_referrals". Read it too,
  // without its separators, for the channel rules only: an example tenant or a UUID
  // is a property of the tenant.
  const site = coords.ats === 'workday' ? (coords.board.split('/').at(-1) ?? '').replace(/[-_.\s]/g, '') : '';
  for (const [re, why] of NOT_PUBLIC_RULES) {
    // A ClearCompany board id is always a GUID: there the UUID is the public board, not a placeholder.
    if (coords.ats === 'clearcompany' && why === UUID_REASON) continue;
    if (re.test(slug)) return why;
    if (site && why !== UUID_REASON && !/example/.test(why) && re.test(site)) return why;
  }
  return null;
}

/**
 * The public API URLs that portals.yml keeps under `api:`, read back to the board URL they name.
 * parseBoardUrl() reads board and posting links; these five API hosts name the same board.
 * @type {ReadonlyArray<[RegExp, (m: RegExpMatchArray) => string]>}
 */
const API_FORMS = Object.freeze([
  [/^https?:\/\/boards-api\.(eu\.)?greenhouse\.io\/v1\/boards\/([A-Za-z0-9._-]+)/i, (m) => `https://job-boards.${m[1] ?? ''}greenhouse.io/${m[2]}`],
  [/^https?:\/\/api\.(eu\.)?lever\.co\/v0\/postings\/([A-Za-z0-9._-]+)/i, (m) => `https://jobs.${m[1] ?? ''}lever.co/${m[2]}`],
  [/^https?:\/\/api\.ashbyhq\.com\/posting-api\/job-board\/([A-Za-z0-9._-]+)/i, (m) => `https://jobs.ashbyhq.com/${m[1]}`],
  [/^https?:\/\/apply\.workable\.com\/api\/v[0-9]+\/(?:accounts|widget\/accounts)\/([A-Za-z0-9._-]+)/i, (m) => `https://apply.workable.com/${m[1]}`],
  [/^https?:\/\/api\.smartrecruiters\.com\/v1\/companies\/([A-Za-z0-9._-]+)/i, (m) => `https://careers.smartrecruiters.com/${m[1]}`],
]);

export function readBoard(url) {
  for (const [re, toBoard] of API_FORMS) { const m = url.match(re); if (m) return parseBoardUrl(toBoard(m)); }
  return parseBoardUrl(url);
}

/**
 * The same board's address on the system's other host, for systems that publish one board
 * under two hosts. Greenhouse serves every board, EU-hosted ones included, from one API
 * (boards-api.greenhouse.io), and an EU-hosted board's postings link to job-boards.eu.greenhouse.io:
 * a posting link and the registry row can name the same board on different hosts (stabilityai,
 * bitpanda, imc… checked 2026-12-15). A Personio board answers on .jobs.personio.de and .com with
 * the same postings. Lever is not aliased: an EU Lever board is not on the US API, so the two
 * hosts are two boards.
 * @param {{ats: string, board: string, region?: string}} coords
 * @returns {string[]} identities (lowercase careers_url) of the other host's address
 */
export function otherHostIdentities(coords) {
  const id = coords.board.toLowerCase();
  if (coords.ats === 'greenhouse') return [coords.region === 'eu' ? `https://job-boards.greenhouse.io/${id}` : `https://job-boards.eu.greenhouse.io/${id}`];
  if (coords.ats === 'personio') return [coords.region === 'com' ? `https://${id}.jobs.personio.de` : `https://${id}.jobs.personio.com`];
  return [];
}
