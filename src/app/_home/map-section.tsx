import Image from 'next/image';
import type { SiteLocale } from '@/components/locale-root-provider';

// The career-ops Map, right under the hero (16 Dec 2026). The hero itself does
// not change. Copy approved by venture-ops on 15 Dec: "Map" stays in English,
// no exact figures here (they go stale), no announcement bar. A plain <a>:
// /map is served by the career-ops-map project through a rewrite.
const COPY: Record<SiteLocale, { line: string; cta: string }> = {
  en: { line: 'The Map finds the jobs. career-ops tells you which are worth your time.', cta: 'Explore the Map' },
  es: { line: 'El Map encuentra las ofertas. career-ops te dice cuáles merecen la pena.', cta: 'Explora el Map' },
  fr: { line: 'Le Map trouve les offres. career-ops vous dit lesquelles en valent la peine.', cta: 'Explorer le Map' },
  de: { line: 'Die Map findet die Stellen. career-ops sagt dir, welche deine Zeit wert sind.', cta: 'Map entdecken' },
  pt: { line: 'O Map encontra as vagas. O career-ops diz quais valem a pena.', cta: 'Explorar o Map' },
  it: { line: 'La Map trova le offerte. career-ops ti dice quali valgono la pena.', cta: 'Esplora la Map' },
  zh: { line: 'Map 帮你找到职位，career-ops 告诉你哪些值得投入时间。', cta: '探索 Map' },
  tr: { line: 'Map ilanları bulur. career-ops hangilerinin zamanına değdiğini söyler.', cta: "Map'i keşfet" },
};

export function MapSection({ locale }: { locale: SiteLocale }) {
  const { line, cta } = COPY[locale];
  return (
    <div className="mx-auto w-full max-w-[1100px] px-6 md:px-12 mt-12 lg:mt-16">
      <a
        href="/map"
        className="group flex flex-col sm:flex-row items-center gap-6 sm:gap-10 overflow-hidden rounded-2xl border border-fd-border bg-[#0b0806] text-left transition-colors hover:border-brand/60"
      >
        <Image
          src="/map-globe.webp"
          alt=""
          width={440}
          height={440}
          className="h-48 w-full object-cover sm:h-56 sm:w-56 sm:shrink-0"
        />
        <div className="flex flex-col items-start gap-5 px-6 pb-8 sm:px-0 sm:pb-0 sm:pr-10">
          <p className="text-xl md:text-2xl leading-snug text-[#f4ece2]">{line}</p>
          <span className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground transition-transform group-hover:translate-x-0.5">
            {cta} <span aria-hidden="true">→</span>
          </span>
        </div>
      </a>
    </div>
  );
}
