import { DEFAULT_OG_IMAGE } from '@/lib/shared';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy · career-ops',
  description:
    'How career-ops.org handles personal data: the mailing list, the web version waitlist and the career-ops Map. GDPR-compliant, no tracking, minimal data.',
  alternates: { canonical: 'https://career-ops.org/privacy' },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    type: 'website',
    url: 'https://career-ops.org/privacy',
    siteName: 'career-ops',
    title: 'Privacy · career-ops',
    description:
      'How career-ops.org handles personal data. Applies to the mailing list, the web version waitlist and the career-ops Map. GDPR-compliant.',
  },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-6 py-12 md:py-16">
      <header className="mb-10">
        <h1 className="text-fd-foreground text-3xl font-medium tracking-tight md:text-4xl">
          Privacy Policy
        </h1>
        <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-fd-muted-foreground">
          <div className="flex gap-2">
            <dt>Effective:</dt>
            <dd className="text-fd-foreground">
              <time dateTime="2026-12-16">16 December 2026</time>
            </dd>
          </div>
          <div className="flex gap-2">
            <dt>Version:</dt>
            <dd className="text-fd-foreground">1.4</dd>
          </div>
        </dl>
      </header>

      <div className="space-y-8 text-fd-foreground/90 leading-relaxed">
        <p>
          This policy explains what data career-ops.org collects, why, and how. It applies to the
          email subscription form on career-ops.org, to the web version waitlist (section 13), to
          companies you share with the career-ops Map (section 14) and to the Map itself (sections
          15 and 16). The website itself collects no other personal data beyond what's described
          below.
        </p>

        <Section title="1. Data Controller">
          <p>
            The data controller for career-ops.org is{' '}
            <strong className="text-fd-foreground">
              Santiago Fernández de Valderrama Aparicio
            </strong>
            , an individual based in Sevilla, Spain. Contact for any privacy matter:{' '}
            <a
              href="mailto:privacy@career-ops.org"
              className="text-fd-foreground underline underline-offset-2"
            >
              privacy@career-ops.org
            </a>
            .
          </p>
        </Section>

        <Section title="2. What data we collect">
          <p>When you subscribe to the mailing list, we collect and process:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              <strong className="text-fd-foreground">Your email address</strong> — to send you the
              announcements you signed up for.
            </li>
            <li>
              <strong className="text-fd-foreground">The IP address</strong> that submitted the
              form — captured automatically by our hosting provider's request logs, retained briefly
              for abuse-prevention and to demonstrate consent if required by a supervisory
              authority.
            </li>
            <li>
              <strong className="text-fd-foreground">The timestamp</strong> of your submission and
              confirmation — captured automatically by our email service provider.
            </li>
          </ul>
          <p className="mt-3">
            career-ops.org does not collect names, account passwords, payment details, or any
            profile data, and does not require accounts.
          </p>
        </Section>

        <Section title="3. Lawful basis for processing">
          <p>
            We process your data on the basis of your{' '}
            <strong className="text-fd-foreground">explicit consent</strong> (Article 6(1)(a) of
            the GDPR), which you give by submitting the subscribe form and confirming your address
            via the link we email you (double opt-in). You can withdraw consent at any time — see
            section 7.
          </p>
        </Section>

        <Section title="4. Purpose and limits">
          <p>
            Your email is used <strong className="text-fd-foreground">only</strong> to send
            career-ops product announcements: new releases, occasional milestone updates, and
            security-relevant communications. We do not send promotional content for third
            parties, do not run advertising campaigns, and do not profile or score subscribers.
          </p>
          <p className="mt-3">The career-ops.org mailing list targets 1–2 emails per month at most, often less.</p>
        </Section>

        <Section title="5. Retention">
          <p>
            We retain your email and consent metadata for as long as you remain subscribed. After
            you unsubscribe or withdraw consent:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Your address is removed from active sending within 24 hours.</li>
            <li>
              Audit data (timestamp of subscription, timestamp of unsubscribe, IP at submission) is
              retained for <strong className="text-fd-foreground">30 days</strong> to satisfy
              demonstration-of-consent obligations, then deleted.
            </li>
          </ul>
          <p className="mt-3">
            Hosting request logs are retained per our hosting provider's standard schedule (see
            section 8).
          </p>
        </Section>

        <Section title="6. Your rights">
          <p>Under the GDPR you can ask us, free of charge, to:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              <strong className="text-fd-foreground">Access</strong> the data we hold about you
              (Art. 15)
            </li>
            <li>
              <strong className="text-fd-foreground">Correct</strong> inaccurate data (Art. 16)
            </li>
            <li>
              <strong className="text-fd-foreground">Delete</strong> your data (Art. 17)
            </li>
            <li>
              <strong className="text-fd-foreground">Restrict</strong> processing of your data
              (Art. 18)
            </li>
            <li>
              <strong className="text-fd-foreground">Receive</strong> a copy in a portable format
              (Art. 20)
            </li>
            <li>
              <strong className="text-fd-foreground">Object</strong> to processing (Art. 21)
            </li>
            <li>
              <strong className="text-fd-foreground">Withdraw</strong> consent at any time without
              giving a reason (Art. 7(3))
            </li>
          </ul>
          <p className="mt-3">
            Send any of these requests to{' '}
            <a
              href="mailto:privacy@career-ops.org"
              className="text-fd-foreground underline underline-offset-2"
            >
              privacy@career-ops.org
            </a>
            . We respond within 30 days, in line with Art. 12(3).
          </p>
        </Section>

        <Section title="7. How to withdraw consent / unsubscribe">
          <p>
            Every email we send includes a one-click unsubscribe link. You can also email{' '}
            <a
              href="mailto:privacy@career-ops.org"
              className="text-fd-foreground underline underline-offset-2"
            >
              privacy@career-ops.org
            </a>{' '}
            with the words "unsubscribe" or "delete me" — we will action it the same business day.
          </p>
          <p className="mt-3">
            Withdrawing consent does not affect the lawfulness of any processing already carried
            out before the withdrawal.
          </p>
        </Section>

        <Section title="8. Third parties (data processors)">
          <p>
            We use the following processors. Each is bound by a data processing agreement (DPA)
            and processes your data only on our instructions.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              <strong className="text-fd-foreground">Resend Inc.</strong> (United States) —
              transactional email and audience management. Subscriber emails are stored in their EU
              region (eu-west-1, Ireland). It also delivers the one notice to the web version waitlist
              (section 13). DPA:{' '}
              <a
                href="https://resend.com/legal/dpa"
                rel="noreferrer noopener"
                className="text-fd-foreground underline underline-offset-2"
              >
                resend.com/legal/dpa
              </a>
            </li>
            <li>
              <strong className="text-fd-foreground">Vercel Inc.</strong> (United States) — website
              hosting and private storage of waitlist email addresses (section 13), in the United
              States (iad1). Captures request IP and timestamps in standard server logs for
              abuse-prevention. DPA:{' '}
              <a
                href="https://vercel.com/legal/dpa"
                rel="noreferrer noopener"
                className="text-fd-foreground underline underline-offset-2"
              >
                vercel.com/legal/dpa
              </a>
            </li>
            <li>
              <strong className="text-fd-foreground">Cloudflare Inc.</strong> (United States) — DNS
              provider. Processes DNS lookup requests; does not store subscriber data.
            </li>
          </ul>
          <p className="mt-3">
            We do not share your data with any other third party. We do not sell your data.
          </p>
        </Section>

        <Section title="9. International transfers">
          <p>
            Some processors are based in the United States. Where data is transferred outside the
            European Economic Area, we rely on the{' '}
            <strong className="text-fd-foreground">Standard Contractual Clauses</strong> approved
            by the European Commission, in line with Article 46(2)(c) GDPR following the Schrems II
            ruling.
          </p>
        </Section>

        <Section title="10. Cookies and analytics">
          <p>
            career-ops.org uses minimal first-party cookies for theme preference and site
            functionality. We use Vercel Analytics and Speed Insights to measure aggregate traffic
            and performance — these are configured to collect anonymous, aggregated metrics and do
            not identify individual visitors. We do not use third-party advertising cookies,
            behavioral profiling, or remarketing pixels.
          </p>
        </Section>

        <Section title="11. Complaints">
          <p>
            If you believe we are processing your data unlawfully, you have the right to lodge a
            complaint with a supervisory authority. In Spain that is the{' '}
            <strong className="text-fd-foreground">Agencia Española de Protección de Datos</strong>{' '}
            (AEPD),{' '}
            <a
              href="https://www.aepd.es"
              rel="noreferrer noopener"
              className="text-fd-foreground underline underline-offset-2"
            >
              aepd.es
            </a>
            . EU residents in other countries may complain to their national data protection
            authority.
          </p>
          <p className="mt-3">
            We would, however, appreciate the chance to address any concerns directly first —
            please email{' '}
            <a
              href="mailto:privacy@career-ops.org"
              className="text-fd-foreground underline underline-offset-2"
            >
              privacy@career-ops.org
            </a>
            .
          </p>
        </Section>

        <Section title="12. Changes to this policy">
          <p>When we make material changes to this policy we will:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Update the effective date and version number at the top.</li>
            <li>Notify active subscribers by email at least 14 days before the changes take effect.</li>
            <li>Keep the previous version available on request.</li>
          </ul>
          <p className="mt-3">
            Editorial corrections (typo fixes, clarifications without substantive change) are made
            silently.
          </p>
        </Section>

        <Section title="13. Web version waitlist">
          <p>
            If you join the waitlist at{' '}
            <a href="/waitlist" className="text-fd-foreground underline underline-offset-2">
              career-ops.org/waitlist
            </a>
            , we store your email address, with the time you joined, so that we can write to you
            once when the web version is ready. We process it on the basis of your consent (Article
            6(1)(a) of the GDPR), and it is kept apart from the mailing list above: joining the
            waitlist does not subscribe you to anything else.
          </p>
          <p className="mt-3">
            Your country, your answer about AI assistants and the link you arrived from are stored
            separately, without your email, and are used only as totals. We also count page loads by
            day and by that link, without an IP address or a cookie.
          </p>
          <p className="mt-3">
            The email addresses are stored privately with Vercel Inc. Resend Inc. receives them only
            to deliver the one message, and nobody else gets them. We delete them once that message
            is sent, or earlier if you ask at{' '}
            <a
              href="mailto:hi@career-ops.org"
              className="text-fd-foreground underline underline-offset-2"
            >
              hi@career-ops.org
            </a>
            . The rights in section 6 apply.
          </p>
        </Section>

        <Section id="shared-companies" title="14. Companies you share with the career-ops Map">
          <p>
            You can share a company&rsquo;s job board that the career-ops Map does not have yet,
            from career-ops once you say yes, or from the Map&rsquo;s page. Only the address of the
            job board is sent. Your name, your email and your CV are never part of it.
          </p>
          <p className="mt-3">
            We keep the address, the hour it first arrived and whether we could read it. Before we
            keep an address we remove anything after a question mark or a hash sign, where an email
            or a code could travel. We do not store who sent it, your network address or your
            browser with it. We keep addresses we cannot use as well, apart, so we can improve how
            we read them; they do not enter the registry. To enforce usage limits, the server counts
            requests by network address in its memory only: the count is never written to disk and
            is lost when the server restarts. Like any request to this site, Vercel&rsquo;s standard
            request logs record your network address and the time (section 8); the addresses you
            share travel in the request body, which those logs do not record.
          </p>
          <p className="mt-3">
            The addresses are stored privately with Vercel Inc. (section 8) and are used only to
            decide which companies to add to the Map. An address that becomes part of the Map is
            public, like every company on it. Sharing never promises that a company will appear, or
            when.
          </p>
        </Section>

        <Section id="map" title="15. The career-ops Map at career-ops.org/map">
          <p>
            <a href="/map" className="text-fd-foreground underline underline-offset-2">
              career-ops.org/map
            </a>{' '}
            searches job postings read from employers&rsquo; public job boards. You need no account
            and give no personal data to use it. Vercel Inc. hosts it, like the rest of this site
            (section 8).
          </p>
          <p className="mt-3">
            When you search, your browser sends your search filters to the Map&rsquo;s server: the
            words you typed and any company, place or other filter you chose. The server uses them
            to answer and keeps recent answers in its memory, with nothing that identifies you; it
            does not write your search to disk. To enforce usage limits, it counts requests by network
            address in its memory only: the count is never written to disk and is lost when the
            server restarts. Vercel&rsquo;s standard request logs record your network address and
            the address requested (section 8). Searches travel in the request body, which those logs
            do not record; a search you open from a shared link carries its filters in the address. To suggest a country,
            the page may use the country Vercel derives from your network address; it is used for
            that answer only and not stored.
          </p>
          <p className="mt-3">
            If you share a search, its link holds the filters, so anyone with the link can see them.
            The image shown with a shared link is made from those filters alone and kept for up to
            seven days.
          </p>
          <p className="mt-3">
            Your saved searches, the country you chose and the date of your last visit stay in your
            browser&rsquo;s storage,
            on your device, so the page can show them next time. They are not sent to us. Clearing
            this site&rsquo;s data in your browser deletes them. The Map sets no cookies.
          </p>
          <p className="mt-3">
            When you open the Map or a shared search, the Map can send Vercel Analytics (section 10)
            one page view for career-ops.org/map. This view excludes your search terms, filters and
            shortlist. We keep it separate from search counts. Before loading Analytics, the Map
            checks your privacy settings. It skips the page view if it detects Do Not Track or
            Global Privacy Control, or if you opt out under &ldquo;Search privacy and this
            device&rdquo; on the Map.
          </p>
          <p className="mt-3">
            &ldquo;Find my city&rdquo; asks your browser for your location only when you press it,
            and your browser asks for your permission first. Your browser uses your coordinates to
            find your country and the nearest city there with matching jobs. We never receive those
            coordinates. The country and city it finds then work like ones you chose yourself.
          </p>
          <p className="mt-3">
            To learn what people search for and where the Map has no results, the server counts
            searches, not people, in weekly groups (from Monday, UTC): by profession or technology
            it recognizes, company, country, city and work arrangement, whether the search found
            jobs, and how long the server took. Profession and country are counted together only
            when a search has exactly one of each. The words you type are never kept: a term the Map
            does not recognize only adds one to an &ldquo;other&rdquo; count. Your network address,
            your CV and any identifier are never part of these counts. A count is saved only once it
            reaches five searches, separately for each group and for searches with and without
            results; smaller remainders stay in the server&rsquo;s memory and are
            dropped at the end of the week or when the server restarts. Saved groups are encrypted
            so that only we can read them, stored privately with Vercel Inc. (section 8) and deleted
            from there after 90 days. We may keep the combined weekly totals we download from it,
            which never hold a single search. Searches are not counted if your browser sends Do Not Track or
            Global Privacy Control, or if you turn counting off under &ldquo;Search privacy and this
            device&rdquo; on the Map; &ldquo;About these numbers&rdquo; on the Map explains them.
            Opening a search from a link, previews and job details are not counted.
          </p>
        </Section>

        <Section id="index-server" title="16. The career-ops Map server for career-ops and AI agents">
          <p>
            career-ops, once you say yes, and AI agents connected through MCP search the Map at
            mcp.career-ops.org. They send your search filters, never your CV. An AI agent may also
            send a short note on the goal of the search; the server sets it aside and does not use or
            keep it. The server keeps no record of your searches or your network address. To answer
            faster, it keeps each answer for up to an hour, under a hash of the search filters, with
            nothing about who asked. To enforce usage limits, it counts requests
            under a fingerprint made with a salt that changes every day and is never stored; the
            counts are deleted once the day is over. The
            server&rsquo;s network provider, Cloudflare, sees your network address, as it does for
            any website it serves.
          </p>
        </Section>

      </div>
    </article>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={id ? 'scroll-mt-24' : undefined}>
      <h2 className="text-fd-foreground text-xl font-medium tracking-tight">{title}</h2>
      <div className="mt-3 space-y-1">{children}</div>
    </section>
  );
}
