import { cn } from '@/lib/cn';

// "Map" in the header, with a small "New" chip. A plain <a>: /map is served by
// the separate career-ops-map project through a rewrite, so Next's client
// navigation would not find it. The word "Map" stays in English on every
// locale (venture-ops, 15 Dec 2026); only the chip is translated.
const NEW = {
  en: 'New',
  es: 'Nuevo',
  fr: 'Nouveau',
  de: 'Neu',
  pt: 'Novo',
  it: 'Nuovo',
  zh: '新',
  tr: 'Yeni',
} as const;

export type MapNavLocale = keyof typeof NEW;

// `tight`: the phone header copy. Below 380px it keeps only "Map" so the
// logo and the menu button still fit on one row (the chip's "Nouveau" did not).
export function MapNavLink({
  locale = 'en',
  className,
  tight = false,
}: {
  locale?: MapNavLocale;
  className?: string;
  tight?: boolean;
}) {
  return (
    <a
      href="/map"
      className={cn(
        'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-1 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground',
        className,
      )}
    >
      Map
      <span className={cn('rounded-full bg-brand/15 px-1.5 py-px text-[0.6875rem] font-semibold leading-4 text-brand', tight && 'max-[379px]:hidden')}>
        {NEW[locale]}
      </span>
    </a>
  );
}
