'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { common } from '@/templates/anjung-telang/data/copy';
import { bookLink, navLinks, route, site, switchLang } from '@/templates/anjung-telang/data/site';
import { Mark } from '@/templates/anjung-telang/components/ui/Mark';
import { OpenStatus } from '@/templates/anjung-telang/components/ui/OpenStatus';
import { cx } from '@/templates/anjung-telang/lib/format';
import { langNames, otherLang, type Lang } from '@/templates/anjung-telang/lib/i18n';

export function Header({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const sheet = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const other = otherLang(lang);

  useEffect(() => setOpen(false), [pathname]);

  // While the menu covers the page: focus stays inside it and Escape closes it.
  useEffect(() => {
    if (!open) return;
    const button = opener.current;
    const items = () => Array.from(sheet.current?.querySelectorAll<HTMLElement>('a, button') ?? []);
    items()[0]?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
      if (event.key !== 'Tab') return;
      const all = items();
      const edge = event.shiftKey ? all[0] : all[all.length - 1];
      if (document.activeElement === edge) {
        event.preventDefault();
        (event.shiftKey ? all[all.length - 1] : all[0]).focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      button?.focus();
    };
  }, [open]);

  const isActive = (path: string) => {
    const href = route(path, lang);
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const switcher = (className: string) => (
    <Link href={switchLang(pathname, other)} hrefLang={other} lang={other} className={className}>
      <span aria-hidden>{other === 'ms' ? 'BM' : 'EN'}</span>
      <span className="sr-only">{langNames[other]}</span>
    </Link>
  );

  return (
    <>
      <header className="at-header">
        <div className="at-shell flex min-h-[4.5rem] items-center gap-2 sm:gap-6">
          <Link href={route('/', lang)} className="mr-auto flex items-center gap-2 py-2 sm:gap-2.5 text-primary">
            <Mark className="hidden h-8 w-8 shrink-0 min-[400px]:block sm:h-9 sm:w-9 text-secondary" />
            <span className="whitespace-nowrap font-serif text-[1.18rem] font-bold leading-none tracking-tight sm:text-[1.45rem]">
              {site.name}
              <span className="sr-only">, {common.home[lang]}</span>
            </span>
          </Link>

          <nav aria-label={lang === 'ms' ? 'Utama' : 'Main'} className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    href={route(link.path, lang)}
                    aria-current={isActive(link.path) ? 'page' : undefined}
                    className={cx(
                      'block py-3 font-semibold underline-offset-[0.4em] decoration-2 hover:text-secondary',
                      isActive(link.path) && 'text-secondary underline',
                    )}
                  >
                    {link.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {switcher('hidden min-h-[2.75rem] min-w-[2.75rem] items-center justify-center font-bold text-primary hover:text-secondary sm:flex')}

          <Link href={route(bookLink.path, lang)} className="at-btn !min-h-[2.75rem] whitespace-nowrap !px-3 !py-2 text-[0.92rem] sm:!px-4 sm:text-[0.98rem]">
            {bookLink.label[lang]}
          </Link>

          <button
            ref={opener}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            className="grid h-11 w-11 shrink-0 place-items-center text-primary xl:hidden"
          >
            <span className="sr-only">{common.menuOpen[lang]}</span>
            <svg viewBox="0 0 28 24" className="h-6 w-7" fill="currentColor" aria-hidden>
              <path d="M0 2h28v4H0zM0 10h28v4H0zM0 18h28v4H0z" />
            </svg>
          </button>
        </div>
      </header>

      {open ? (
        <div role="dialog" aria-modal="true" aria-label={common.whereTo[lang]} className="fixed inset-0 z-[80]">
          <div className="at-slats" aria-hidden>
            {Array.from({ length: 8 }, (_, i) => (
              <span key={i} style={{ '--i': i } as React.CSSProperties} />
            ))}
          </div>
          <div ref={sheet} className="at-sheet at-boards relative z-[70] flex h-full flex-col overflow-y-auto !bg-transparent !bg-none">
            <div className="at-shell flex min-h-[4.5rem] items-center justify-between">
              <span className="font-serif text-[1.3rem] font-bold">{common.whereTo[lang]}</span>
              <button type="button" onClick={() => setOpen(false)} className="min-h-[2.75rem] px-2 font-bold underline underline-offset-4">
                {common.menuClose[lang]}
              </button>
            </div>
            <ul className="at-shell flex flex-col pb-6 pt-4">
              {[{ path: '/', label: { en: 'Home', ms: 'Utama' } }, ...navLinks, bookLink].map((link) => (
                <li key={link.path}>
                  <Link
                    href={route(link.path, lang)}
                    onClick={() => setOpen(false)}
                    aria-current={(link.path === '/' ? pathname === route('/', lang) : isActive(link.path)) ? 'page' : undefined}
                    className="block py-1.5 font-serif text-[clamp(2rem,9vw,2.9rem)] font-bold leading-[1.15] tracking-tight decoration-[3px] underline-offset-[0.18em] hover:text-primary-soft aria-[current]:underline"
                  >
                    {link.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="at-shell mt-auto flex flex-wrap items-center justify-between gap-4 pb-20">
              <OpenStatus lang={lang} />
              {switcher('at-btn !px-4')}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
