#!/usr/bin/env node
// Builds src/lib/board-intake/known-boards.json from the employer registry of a career-ops
// checkout (employers/boards/<ats>/<letter>.ndjson): identity -> company name, or 0 for a
// board the registry retired on purpose. Run it again when the registry changes:
//   node scripts/build-known-boards.mjs <path to a career-ops checkout>
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { boardIdentity, loadAggregatorDomains } from '../src/lib/board-intake/core/seeds/employers-validate.mjs';

const root = process.argv[2];
if (!root) throw new Error('usage: build-known-boards.mjs <career-ops checkout>');
const dir = join(root, 'employers', 'boards');
const known = {};
let rows = 0, retired = 0;
for (const ats of readdirSync(dir).sort()) {
  for (const file of readdirSync(join(dir, ats)).filter((f) => f.endsWith('.ndjson')).sort()) {
    for (const line of readFileSync(join(dir, ats, file), 'utf8').split('\n')) {
      if (!line.trim()) continue;
      const row = JSON.parse(line);
      rows++;
      if (row.retired) retired++;
      known[boardIdentity(row)] = row.retired ? 0 : String(row.name);
    }
  }
}
writeFileSync(new URL('../src/lib/board-intake/known-boards.json', import.meta.url), JSON.stringify(known));
writeFileSync(
  new URL('../src/lib/board-intake/aggregator-domains.json', import.meta.url),
  JSON.stringify([...loadAggregatorDomains()].sort()),
);
console.log(`${rows} rows, ${retired} retired, ${Object.keys(known).length} identities`);
