'use client';

import Image from 'next/image';
import { usePathname, useRouter } from '@/i18n/routing';
import { useTransition, useState, useEffect, useRef } from 'react';
import { useSlugMap } from '@/components/context/SlugMapContext';

const locales = [
  { code: 'pt', label: 'PT', flag: 'https://flagcdn.com/w20/pt.png' },
  { code: 'en', label: 'EN', flag: 'https://flagcdn.com/w20/gb.png' },
  { code: 'fr', label: 'FR', flag: 'https://flagcdn.com/w20/fr.png' },
];

export default function LocaleSwitcher({
  locale,
  slugMap: slugMapProp,
}: {
  locale: string;
  slugMap?: Record<string, string>;
}) {
  const router        = useRouter();
  const pathname      = usePathname();
  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { slugMap: slugMapCtx } = useSlugMap();

  // Context (set by blog post page) takes priority over prop
  const slugMap = slugMapCtx ?? slugMapProp ?? null;

  const active = locales.find((l) => l.code === locale) ?? locales[0];
  const others = locales.filter((l) => l.code !== locale);

  function switchLocale(nextLocale: string) {
    if (isPending || nextLocale === locale) return;
    setOpen(false);
    startTransition(() => {
      if (slugMap) {
        // On blog post pages: navigate to the translated slug if available,
        // otherwise fall back to the current slug (cross-locale lookup handles it server-side)
        const targetSlug = slugMap[nextLocale] || slugMap[locale] || slugMap.pt;
        if (targetSlug) {
          router.push(`/blog/${targetSlug}`, { locale: nextLocale });
          return;
        }
      }
      router.replace(pathname, { locale: nextLocale });
    });
  }

  /* close on outside click */
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div ref={ref} className="relative flex items-center">
      {/* Active locale trigger */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-busy={isPending}
        aria-label={active.label}
        className={`inline-flex min-h-11 items-center gap-2 px-3 rounded-full text-xs font-semibold hover:bg-black/10 transition-colors whitespace-nowrap ${isPending ? 'opacity-70' : ''}`}
      >
        <Image src={active.flag} alt="" width={20} height={14} sizes="20px" className="rounded-sm object-cover" />
        <span>{active.label}</span>
        <svg
          className={`w-3 h-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute top-full right-0 mt-1 flex flex-col gap-1 bg-white rounded-xl shadow-lg py-1 z-50 min-w-[80px]">
          {others.map((loc) => (
            <button
              key={loc.code}
              type="button"
              onClick={() => switchLocale(loc.code)}
              aria-busy={isPending}
              aria-label={loc.label}
              className={`inline-flex min-h-11 items-center gap-2 px-3 text-gray-800 text-xs font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap w-full ${isPending ? 'opacity-70' : ''}`}
            >
              <Image src={loc.flag} alt="" width={20} height={14} sizes="20px" className="rounded-sm object-cover" />
              <span>{loc.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
