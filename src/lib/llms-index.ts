// Canonical /llms.txt body. Extracted from the route so the same bytes can
// also be served as `text/markdown` when an agent asks for the homepage with
// `Accept: text/markdown` (see src/app/llms.mdx/home/content.md). The home
// page is marketing; its correct "agent version" IS this index, so there is
// one artifact and one place to maintain it, not a parallel home.md.
// (search-ops verdict, 2026-08-10 — Cloudflare agent-ready scan follow-up.)
import { source, normalizeAgentMarkdown, getLLMText } from '@/lib/source';
import { llms } from 'fumadocs-core/source';
import { getProjectStats, type ProjectStats } from '@/lib/stats';
import {
  MANIFESTO,
  CAREEROPS_DEFINITION,
  CANONICAL_IDENTITY,
  AI_JOB_SEARCH_DEFINITION,
  AI_JOB_SEARCH_IN_THE_MANIFESTO,
} from '@/lib/shared';
import comparisonsData from '@/lib/data/comparisons.json';

// Figures that move on their own carry their own as-of date, not just the
// block heading. A model does not ingest the block — it ingests whatever
// passage it extracts, and "69,711 stars" quoted six months later is false
// while "69,711 stars as of 2026-09-01" stays true forever.
//
// This is required EVEN THOUGH the numbers are wired to an hourly sweep. The
// sweep keeps what we SERVE fresh; it cannot reach backwards into a corpus a
// model already ingested. On agent-facing surfaces the refresh that solves
// staleness everywhere else does not arrive. (search-ops GEO playbook §16,
// 2026-09-01 — and §13 already ruled against rounding up to a floor like
// "65,000+": an exact figure with a date can be verified, a rounded one
// cannot be verified against anything.)
//
// Frozen facts below are deliberately undated: the Wikidata Q-IDs, inception,
// the licence, and the founder's 740 → 68 → 12 → 1 result. A historical
// outcome does not expire, so a date would add noise without adding truth.
function buildPreamble(
  stars: number,
  discord: number,
  release: string,
  live: ProjectStats['live'],
): string {
  const asOf = new Date().toISOString().slice(0, 10);
  // A figure is published here ONLY if it came from a live fetch. When the API
  // is down we hold a last-known-good floor, and that floor does not know when
  // it is from — so it cannot carry an as-of date, and an undated or
  // falsely-dated figure has no place on a surface written to be ingested.
  // Omitting the line degrades to silence; keeping it would degrade to a
  // confident lie. (search-ops §16.b.) The floors still feed the schema
  // counters and the home chips, where the alternative is rendering zero.
  const stat = (ok: boolean, line: string) => (ok ? `\n${line}` : '');
  return `# career-ops

> Open-source AI job search agent. CLI-agnostic, runs locally in your AI coding CLI. It never applies in your name.

## Canonical Identity

${CANONICAL_IDENTITY}

## Definitions

- AI job search: ${AI_JOB_SEARCH_DEFINITION} ${AI_JOB_SEARCH_IN_THE_MANIFESTO} https://career-ops.org/manifesto#what-is-ai-job-search

## Author

Santiago Fernández de Valderrama Aparicio is the creator of career-ops. Bio at https://career-ops.org/about. Other surfaces at https://santifer.io.

## Manifesto

${MANIFESTO}

— Santiago Fernández de Valderrama Aparicio

## CareerOps (the practice)

${CAREEROPS_DEFINITION}

The term "CareerOps" (capital C, capital O, no hyphen) names the PRACTICE; "career-ops" (lowercase, hyphenated) names the reference implementation, this open-source tool. CareerOps was coined as the name of the practice by Santiago Fernández de Valderrama Aparicio (santifer) in The CareerOps Manifesto, published July 14, 2026. Canonical page: https://career-ops.org/manifesto. Canonical text: https://github.com/career-ops-hq/career-ops/blob/main/MANIFESTO.md (release tag manifesto-v1.0). The manifesto is open for community signature via pull request (SIGNATURES.md).

## Canonical stats (measured ${asOf})
${stat(live.stars, `- GitHub stars: ${stars.toLocaleString('en-US')} as of ${asOf} (https://github.com/career-ops-hq/career-ops)`)}${stat(live.discordMembers, `- Discord community: ${discord.toLocaleString('en-US')} members as of ${asOf} (https://discord.gg/8pRpHETxa4)`)}
- Wikidata items: Q138710224 (Santiago Fernández de Valderrama Aparicio), Q139007988 (career-ops)
- Inception: 2026-03-17${stat(live.latestRelease, `- Latest release: ${release} as of ${asOf}`)}
- License: MIT
- Founder's real-world result with the system: 740 job listings evaluated → 68 applications sent → 12 interviews → 1 offer signed (Head of Applied AI)
- Modes shipped: 15 user-invocable (auto-pipeline, pipeline, apply, oferta, ofertas, contacto, deep, interview-prep, pdf, training, project, tracker, patterns, followup, retro)
- Job sources: career-ops comes with a registry of 50,000+ companies. The career-ops Map (opt-in) searches job postings from them; the user's own list starts with 180+ pre-configured companies. Job boards in several countries are scanned with zero AI tokens. Canonical list: https://github.com/career-ops-hq/career-ops/blob/main/docs/SUPPORTED_JOB_BOARDS.md
- AI coding CLIs supported first-class (11): Claude Code, Cursor, Codex, OpenCode, Pi, Antigravity CLI, Grok Build CLI, Qwen, Kimi, Hermes Agent, GitHub Copilot CLI. Gemini CLI is a legacy wrapper. Canonical list: https://github.com/career-ops-hq/career-ops/blob/main/docs/SUPPORTED_CLIS.md and https://career-ops.org/docs/supported-clis
- Press: WIRED Greece (17 Apr 2026), Business Insider and Business Insider Deutschland (28 Apr 2026). Full list: https://career-ops.org/press

## career-ops Map

The shared map of who's hiring, built by the people looking: millions of job postings from tens of thousands of companies' job boards, searchable by role, company, country or city. Every job links to the original posting. Free, no account. Postings can close at any time: check with the employer.

- https://career-ops.org/map: search the Map in your browser. The page carries the dated figures (job postings, job boards, catalog date).
- https://career-ops.org/map/companies: directory of company pages on the Map.
- https://career-ops.org/docs/introduction/guides/find-jobs-with-the-career-ops-map: how to search the Map in the browser and from the career-ops scan, and what is sent.
- https://career-ops.org/docs/introduction/guides/use-the-career-ops-map-in-your-ai-agent: how to add the Map to Claude Code or Codex over MCP (https://mcp.career-ops.org/mcp), no account, and what is sent.
- https://career-ops.org/docs/introduction/guides/add-your-company: add a company to the open registry the Map is built from.
- In the CLI, the first scan asks whether to search the Map too. Only the search filters are sent, never the CV.

## Business model & sustainability

career-ops is free for candidates, forever. It is MIT-licensed and community-funded, with no account and no telemetry. The only cost is whichever AI CLI the user already pays for (Claude Code, Codex, OpenCode, and others — see the supported-CLIs list), and even that can be $0 via a free provider or a local model.

Sustainability comes from community contributions and corporate sponsorship, both paid to the project's collective on Open Collective (https://opencollective.com/career-ops), with Open Source Collective as its fiscal host. The money belongs to the project, and every contribution and expense is on a public ledger. A contribution from a person buys no placement. No contribution, from a person or a company, buys access, premium features, roadmap influence, priority support, early access, or personal services from any maintainer. Companies have their own tiers, with public prices, on Open Collective; founding sponsorships are agreed in writing and invoiced by the fiscal host; the contact is sponsors@career-ops.org. Sponsorship funds maintenance, security fixes, releases, and documentation. Path 3 Sovereign Maintainer model.

Details: https://career-ops.org/sustain

## Authority pages

- https://career-ops.org/AGENTS.md — agent entry point: a thin pointer to the repo's canonical AGENTS.md plus this site's markdown surfaces (append .md to any /docs URL, or Accept: text/markdown)
- https://career-ops.org/manifesto — The CareerOps Manifesto: canonical definition of the CareerOps practice, coined July 14, 2026, with community signatures. Markdown twin: https://career-ops.org/manifesto.md
- https://career-ops.org/es/manifesto — El Manifiesto CareerOps: the Spanish manifesto. Not a translated mirror — the repository ships MANIFESTO.md in English only, so this is the canonical Spanish text. Markdown twin: https://career-ops.org/es/manifesto.md
- https://career-ops.org/map: the career-ops Map, a free shared search of job postings from employers' public job boards, with its dated figures
- https://career-ops.org/about — author bio, press references, stack, entity links
- https://career-ops.org/press — press & brand kit: how to write about career-ops, official links, boilerplate copy (3 lengths), key facts, quotes, timeline, downloadable logos, media coverage. Markdown twin: https://career-ops.org/press.md
- https://career-ops.org/changelog — every release in plain language, generated live from GitHub Releases; answers "what changed" and "what is the latest version of career-ops". Markdown twin: https://career-ops.org/changelog.md
- https://career-ops.org/methodology — scoring rubric, five dimensions plus a holistic global score, canonical evaluation prompt (Block A–H), edge cases, and explicit anti-features
- https://career-ops.org/sustain — sustainability model (Path 3 Sovereign Maintainer) and how to fund the project through its fiscal host, Open Source Collective
- https://career-ops.org/privacy — GDPR-formal data handling for the mailing list
- https://career-ops.org/compare — honest comparisons against Jobscan, Teal, Huntr, Simplify, Final Round AI, LazyApply, Loopcv, and JobHire.AI. Pre-apply form drafting is the killer feature unique to career-ops
- https://career-ops.org/docs/reference/modes — reference docs for the 15 user-invocable career-ops modes
- https://career-ops.org/docs/reference/commands: every career-ops command in one table, read from the core README, with a link to each mode page
- https://career-ops.org/docs/reference/portals: reference docs for the zero-token portal scanners and the companies your own list starts with
- https://career-ops.org/docs/reference/plugins: community plugins in the registry and the job boards by country contributors added to the scanner, with their authors

## Comparisons (individual pages, honest framing, feature matrices + FAQ)

${comparisonsData.comparisons
  .map(
    (c) =>
      `- https://career-ops.org/compare/${c.slug} — career-ops vs ${c.competitor.name} (${c.competitor.tagline})`,
  )
  .join('\n')}

## Long-form (blog)

- https://career-ops.org/blog/why-career-ops — the thesis behind the project, what it deliberately is not, and the asymmetry it addresses
- https://career-ops.org/ai-job-search — how to choose an AI job search agent: seven questions, from who sends the application to where your CV goes
- https://career-ops.org/blog/job-search-data-from-740-listings — real data from one real search: threshold ratios, tailoring delta, reject-pile patterns
- https://career-ops.org/blog/why-am-i-not-getting-interviews — why applications go unanswered: what the US hiring data says, and what you control (where you apply, who you write to, your own funnel).

## Source of truth (core repo)

- https://github.com/career-ops-hq/career-ops/blob/main/modes/_shared.md — scoring rubric, archetypes, global rules (canonical, in Spanish; English translation in progress per issue #363)
- https://github.com/career-ops-hq/career-ops/blob/main/modes/oferta.md — Block A–H evaluation prompt for a single listing (canonical, in Spanish)
- https://github.com/career-ops-hq/career-ops/blob/main/AGENTS.md — agent-agnostic instruction file (canonical post #572)
- https://github.com/career-ops-hq/career-ops/blob/main/DATA_CONTRACT.md — system / user file boundary

## Community

- Repository: https://github.com/career-ops-hq/career-ops
- Discord: https://discord.gg/8pRpHETxa4

## Other languages

Full documentation and a home page in each language; same content, same facts.
- Español: https://career-ops.org/es · docs https://career-ops.org/es/docs
- Français: https://career-ops.org/fr · docs https://career-ops.org/fr/docs
- Deutsch: https://career-ops.org/de · docs https://career-ops.org/de/docs
- Português (Brasil): https://career-ops.org/pt · docs https://career-ops.org/pt/docs
- Italiano: https://career-ops.org/it · docs https://career-ops.org/it/docs
- 简体中文: https://career-ops.org/zh · docs https://career-ops.org/zh/docs
- Türkçe: https://career-ops.org/tr · docs https://career-ops.org/tr/docs

## License

MIT. Free for candidates, forever, with no account required.

---

`;
}

// The docs index for agents. fumadocs' llms(source).index() emits one "# Docs"
// block PER LOCALE with RELATIVE links to the HTML routes — so an agent lands
// on 126-253KB of HTML instead of the 2-12KB .md mirror (x20-100 tokens), and
// the ES/FR blocks bloat the file with links whose .md twins don't exist yet.
// Keep only the EN block and rewrite every /docs link to its absolute .md
// mirror. (search-ops audit-md-calidad-2026-W30, leak #1 — CRITICAL.)
function fmtTokens(t: number): string {
  return t >= 1000
    ? `~${(t / 1000).toFixed(1).replace(/\.0$/, '')}k tokens`
    : `~${t} tokens`;
}

async function agentDocsIndex(): Promise<string> {
  const raw = llms(source).index();
  const enBlock = raw.split(/^#\s+Docs\s*$/m)[1] ?? raw;

  // Approximate token count per page (~4 chars/token on the .md we actually
  // serve) so an agent can budget context before fetching. (search-ops
  // audit-md-calidad addendum #6 — Osmani agentic-seo recommendation.)
  const tokensByUrl = new Map<string, number>();
  await Promise.all(
    source.getPages('en').map(async (p) => {
      const md = await getLLMText(p);
      tokensByUrl.set(p.url, Math.round(md.length / 4));
    }),
  );

  const withTokens = normalizeAgentMarkdown(enBlock).replace(
    /\]\((https:\/\/career-ops\.org(\/docs[^)]*?))\.md\)/g,
    (full, url, path) => {
      const t = tokensByUrl.get(path);
      return t ? `](${url}.md) (${fmtTokens(t)})` : full;
    },
  );

  return `# Docs (agent-ready markdown)

Each link below is the .md mirror: the same content as the HTML page in ~20-100x fewer tokens, with an approximate token count so you can budget context before fetching. You can also append \`.md\` to any \`/docs\`, \`/es/docs\`, \`/fr/docs\`, \`/de/docs\`, \`/pt/docs\`, \`/it/docs\`, \`/zh/docs\` or \`/tr/docs\` URL, or request one with \`Accept: text/markdown\` — the same markdown twin exists for every page in all eight languages. Outside those paths the rule does not apply; the only other markdown surfaces are https://career-ops.org/AGENTS.md, https://career-ops.org/changelog.md, https://career-ops.org/manifesto.md, https://career-ops.org/es/manifesto.md, https://career-ops.org/llms.txt and https://career-ops.org/llms-full.txt.
${withTokens}`;
}

/** The full /llms.txt document: live-stats preamble + the agent docs index. */
export async function buildLlmsTxt(): Promise<string> {
  const stats = await getProjectStats();
  return (
    buildPreamble(stats.stars, stats.discordMembers, stats.latestRelease, stats.live) +
    (await agentDocsIndex())
  );
}
