import { DEFAULT_OG_IMAGE } from '@/lib/shared';
import type { Metadata } from 'next';
import { instrumentSerif, instrumentSerifRegular } from '@/lib/fonts';
import { sustainSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Sustain · career-ops',
  description:
    'career-ops is permanently free, MIT-licensed, and community-funded. Sponsorship funds the project through its fiscal host and never buys direction.',
  alternates: { canonical: 'https://career-ops.org/sustain' },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    type: 'website',
    url: 'https://career-ops.org/sustain',
    siteName: 'career-ops',
    title: 'Sustain · career-ops',
    description:
      'career-ops is permanently free, MIT-licensed, and community-funded. Sponsorship funds the project through its fiscal host and never buys direction.',
  },
  robots: { index: true, follow: true },
};

// Three blocks, always in this order, so the scarcity at the top shows: the
// founding tier first, then sponsors (the README row and this page), then
// supporters (this page). A tier with nobody in it renders nothing; we don't
// show empty slots to look bigger than we are. Every link is rel="sponsored".
type SponsorEntry = {
  name: string;
  href: string;
  logo: string;
  width: number;
  height: number;
  blurb: string;
};

const SPONSOR_TIERS: { label: string; entries: SponsorEntry[] }[] = [
  { label: 'Founding Sponsors', entries: [] },
  {
    label: 'Sponsors',
    entries: [
      {
        name: 'SerpApi',
        href: 'https://serpapi.com/career-ops-org',
        logo: '/sponsors/serpapi.svg',
        width: 1764,
        height: 439,
        blurb:
          'Build a portfolio project with live search data. SerpApi gives developers structured JSON/Markdown from Google Search, Maps, Shopping, and other engines through a simple API call.',
      },
    ],
  },
  { label: 'Supporters', entries: [] },
];

export default function SustainPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sustainSchema()) }}
      />
      <article className="mx-auto w-full max-w-2xl px-6 py-12 md:py-16">
        <header className="mb-12">
          <h1
            className={`${instrumentSerifRegular.className} text-fd-foreground text-3xl md:text-4xl xl:text-5xl tracking-tight leading-tight`}
          >
            career-ops is permanently free, MIT-licensed, and community-funded.
          </h1>
          <p className="mt-4 text-fd-muted-foreground text-base lg:text-lg leading-relaxed">
            Sponsorship funds the project through its fiscal host, Open Source Collective, and goes to maintenance, security fixes, releases, and documentation. It never buys direction.
          </p>
        </header>

        <div className="space-y-12 text-fd-foreground/90 leading-relaxed">
          <section>
            <p>
              career-ops is free software, MIT-licensed forever. Every mode, every portal
              scraper, the five-dimension rubric, the Block A&ndash;H evaluation prompt &mdash;
              they cost nothing to install, and they never will. But sustained maintenance
              is work: reading hundreds of community issues and writing thoughtful responses,
              investigating the edge case in <code className="font-mono text-fd-foreground">/scan</code>{' '}
              that surfaces in 1 of 200 listings, refusing the next
              &ldquo;auto-apply&rdquo; pull request with an explanation rather than silence.
              If career-ops saved you hours of spreadsheet work, surfaced a job interview,
              or just clarified what AI-augmented work looks like &mdash; and you have spare
              income &mdash; sponsoring the project is how you keep that work moving.
              Same five-star rubric. Same anti-spray-and-pray philosophy. Same MIT license.
            </p>
          </section>

          <section>
            <h2 className="text-fd-foreground text-xl font-medium tracking-tight">
              How to sustain
            </h2>
            <p className="mt-3">
              Contribute to the project&rsquo;s collective on Open Collective, once or on a
              recurring basis. Open Source Collective is its fiscal host: the money belongs
              to the project, and every contribution and expense is on a public ledger. If
              you&rsquo;d rather not be named, Open Collective lets you contribute incognito:
              the amount stays public, your name doesn&rsquo;t.
              No contribution from a person gates a perk. That is deliberate. A contribution
              that buys something is a contribution that can be leaned on.
            </p>
            <p className="mt-5">
              <a
                href="https://opencollective.com/career-ops"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex justify-center rounded-full bg-brand text-brand-foreground hover:bg-brand-200 font-medium tracking-tight transition-colors text-base px-8 py-3.5"
              >
                Contribute on Open Collective &rarr;
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-fd-foreground text-xl font-medium tracking-tight">
              What sponsorship doesn&rsquo;t get you
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                <strong>No private support.</strong> Technical questions get answered in
                the open community, where the next person searching the same problem can
                find the answer.
              </li>
              <li>
                <strong>No early access.</strong> Release windows are the same for everyone.
              </li>
              <li>
                <strong>No priority support.</strong> The triage queue is the triage queue.
              </li>
              <li>
                <strong>No premium docs.</strong> Everything is at career-ops.org/docs,
                MIT-licensed, free.
              </li>
              <li>
                <strong>No roadmap influence.</strong> Direction is set by the maintainer in
                conversation with the community. Money cannot buy a feature.
              </li>
              <li>
                <strong>No data ownership.</strong> There is no backend that sees your CV: it goes
                from your machine to the AI provider you chose, and nowhere else, sponsor or not.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-fd-foreground text-xl font-medium tracking-tight">
              Corporate sponsorship
            </h2>
            <p className="mt-3">
              A contribution from a person buys no placement and no access, at any amount.
              Companies have their own tiers, with public prices, on Open Collective;
              placement starts after a quick fit check, and founding sponsorships are agreed
              in writing and invoiced by the fiscal host. Visibility only: it buys no
              influence over the roadmap and no personal services from any maintainer.
            </p>
            <p className="mt-3">
              If you represent a mission-aligned organization, an open-source program
              office, a developer-tooling company, or a hiring-side product that respects
              the data contract, write to{' '}
              <a
                href="mailto:sponsors@career-ops.org"
                className="text-fd-foreground underline underline-offset-2"
              >
                sponsors@career-ops.org
              </a>
              .
            </p>
          </section>

          {/* Clause 2.a of the signed agreement: logo, name, description and a
              backlink, on this page. The link carries rel="sponsored" because it
              is a paid placement and search engines require the label (2.d), and
              the section is headed "Sponsors" because sponsored content is always
              labelled as such. The logo file is committed here rather than
              hotlinked from the core repo, so this page does not depend on
              another repository staying reachable. No badge under the logo: this
              is a sponsor row, not a founding slot, and the two are not the same
              thing. If this page is ever redesigned, 2.e requires placement of
              equivalent prominence. */}
          <section>
            <h2 className="text-fd-foreground text-xl font-medium tracking-tight">
              Sponsors
            </h2>
            <p className="mt-3">
              career-ops is permanently free for candidates. Candidates never pay the
              project, and are never the product. Companies that sponsor it do so through the project&rsquo;s
              fiscal host, Open Source Collective. Sponsors appear in the Sponsors row of the
              README and on this page; Supporters, on this page. The README is where the
              project is seen; this page is where it&rsquo;s explained.
            </p>

            {SPONSOR_TIERS.filter((tier) => tier.entries.length > 0).map((tier) => (
              <div key={tier.label} className="mt-6">
                <h3 className="text-xs uppercase tracking-[0.2em] text-fd-muted-foreground">
                  {tier.label}
                </h3>
                {tier.entries.map((entry) => (
                  <a
                    key={entry.name}
                    href={entry.href}
                    rel="sponsored noopener"
                    target="_blank"
                    className="mt-3 block rounded-lg border border-fd-foreground/10 bg-fd-card/40 p-6 no-underline transition-colors hover:border-fd-foreground/20"
                  >
                    <img
                      src={entry.logo}
                      alt={entry.name}
                      width={entry.width}
                      height={entry.height}
                      className="h-10 w-auto"
                    />
                    <p className="text-fd-foreground mt-4 text-base font-medium">{entry.name}</p>
                    <p className="text-fd-muted-foreground mt-1 text-sm leading-relaxed">
                      {entry.blurb}
                    </p>
                  </a>
                ))}
              </div>
            ))}

            <blockquote className="border-fd-foreground/15 text-fd-muted-foreground mt-5 border-l-2 pl-4 text-sm leading-relaxed italic">
              Sponsorship buys clearly labeled visibility, never influence: no amount of
              money changes the roadmap or places anything in the product. Sponsors never
              appear in evaluations, rankings or recommendations.
            </blockquote>

            <p className="mt-4 text-fd-muted-foreground text-sm italic">
              Logos appear here only when real sponsors back the project. We don&rsquo;t
              render placeholders to look bigger than we are.
            </p>
          </section>

          {/* Kept separate from the paid section on purpose. Tools given through
              an open-source program are not sponsorship and must not read as a
              logo slot someone bought: mixing the two would make a real sponsor's
              placement look cheaper and a donated licence look purchased. Same
              vocabulary as the rest of the page — what it funds, never who it
              funds. */}
          <section>
            <h2 className="text-fd-foreground text-xl font-medium tracking-tight">
              In-kind support
            </h2>
            <p className="mt-3">
              Tooling provided to the maintainer through open source programs, for use on
              the project. It comes with no say over direction, like everything else on this
              page.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              {/* Deliberately unlinked. openai.com blocks automated checks, and the
                  one reachable candidate (developers.openai.com/codex/open-source)
                  documents Codex's open-source components, not the grant programme.
                  A wrong link on the line that credits a benefactor is worse than
                  none; name the programme and let the reader search it. */}
              <li>
                OpenAI, Codex for Open Source: six months of ChatGPT Pro, from
                August 2026.
              </li>
            </ul>
          </section>
        </div>

        <hr className="my-12 w-32 mx-auto border-t-2 border-fd-foreground/20 lg:w-40" />

        <p
          className={`${instrumentSerif.className} text-center text-xl md:text-2xl leading-snug text-fd-foreground/80`}
        >
          Don&rsquo;t sponsor if you&rsquo;re in debt. Don&rsquo;t sponsor if it stresses
          your rent. The project is free for a reason.
        </p>

        <p className="mt-16 text-center text-xs text-fd-muted-foreground">
          Last updated <time dateTime="2026-10-13">13 October 2026</time>
        </p>
      </article>
    </>
  );
}
