'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Mark } from '@/templates/tiga-tangkai/components/ui/Mark';
import { common } from '@/templates/tiga-tangkai/data/copy';
import { askLink, navLinks, route, site, switchLang, traceLink } from '@/templates/tiga-tangkai/data/site';
import { cx } from '@/templates/tiga-tangkai/lib/format';
import { langNames, otherLang, type Lang } from '@/templates/tiga-tangkai/lib/i18n';

export function Header({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const sheet = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const other = otherLang(lang);

  useEffect(() => setOpen(false), [pathname]);

  // Clear over the coloured top of a page, white once that has scrolled away.
  useEffect(() => {
    let waiting = 0;
    const look = () => {
      waiting = 0;
      const ground = document.querySelector('[data-tt-ground]');
      setSolid(!ground || ground.getBoundingClientRect().bottom < 76 || (!ground.hasAttribute('data-live') && window.scrollY > 40));
    };
    const ask = () => {
      if (!waiting) waiting = window.requestAnimationFrame(look);
    };
    look();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      window.cancelAnimationFrame(waiting);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, [pathname]);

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
      <header className="tt-header" data-solid={solid ? 'yes' : undefined}>
        <div className="tt-shell flex min-h-[4.75rem] items-center gap-2 sm:gap-5">
          <Link href={route('/', lang)} className="mr-auto flex items-center gap-2.5 py-2">
            <Mark className="h-9 w-9 shrink-0" />
            <span className="whitespace-nowrap font-serif text-[1.25rem] font-bold leading-none sm:text-[1.45rem]">
              {site.name}
              <span className="sr-only">, {common.home[lang]}</span>
            </span>
          </Link>
          <nav aria-label={lang === 'ms' ? 'Utama' : 'Main'} className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link href={route(link.path, lang)} aria-current={isActive(link.path) ? 'page' : undefined} className={cx('block py-3 font-semibold decoration-2 underline-offset-[0.4em] hover:underline', isActive(link.path) && 'underline')}>
                    {link.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {switcher('hidden min-h-[2.75rem] min-w-[2.75rem] items-center justify-center font-bold underline-offset-4 hover:underline sm:flex')}
          <span className="hidden shrink-0 min-[430px]:block">
            <Link href={route(askLink.path, lang)} className="tt-btn !min-h-[2.75rem] whitespace-nowrap !px-4 !py-2 text-[0.98rem]">
              {askLink.label[lang]}
            </Link>
          </span>
          <button ref={opener} type="button" onClick={() => setOpen(true)} aria-expanded={open} className="flex min-h-[2.75rem] shrink-0 items-center gap-2 px-1 font-bold xl:hidden">
            <svg viewBox="0 0 24 18" className="h-[1.05rem] w-6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
              <path d="M2 2h20M2 9h20M2 16h20" />
            </svg>
            {common.menu[lang]}
          </button>
        </div>
      </header>

      {open ? (
        <div role="dialog" aria-modal="true" aria-label={common.menu[lang]} ref={sheet} data-crop="padi" className="tt-ground fixed inset-0 z-[80] flex flex-col overflow-y-auto">
          <div className="tt-shell flex min-h-[4.75rem] shrink-0 items-center justify-between">
            <span className="flex items-center gap-2.5 font-serif text-[1.25rem] font-bold">
              <Mark className="h-9 w-9" />
              {site.name}
            </span>
            <button type="button" onClick={() => setOpen(false)} className="min-h-[2.75rem] px-1 font-bold underline underline-offset-4">
              {common.close[lang]}
            </button>
          </div>
          <ul className="tt-shell pb-6 pt-4">
            {[{ path: '/', label: common.home }, ...navLinks, traceLink].map((link) => (
              <li key={link.path}>
                <Link
                  href={route(link.path, lang)}
                  onClick={() => setOpen(false)}
                  aria-current={(link.path === '/' ? pathname === route('/', lang) : isActive(link.path)) ? 'page' : undefined}
                  className="block py-1.5 font-serif text-[clamp(1.9rem,8vw,2.7rem)] font-bold leading-[1.15] decoration-[3px] underline-offset-[0.18em] hover:underline aria-[current]:underline"
                >
                  {link.label[lang]}
                </Link>
              </li>
            ))}
          </ul>
          <div className="tt-shell mt-auto flex flex-wrap items-center gap-3 pb-20">
            <Link href={route(askLink.path, lang)} onClick={() => setOpen(false)} className="tt-btn">
              {askLink.label[lang]}
            </Link>
            <Link href={switchLang(pathname, other)} hrefLang={other} lang={other} className="tt-btn" data-tone="line">
              {langNames[other]}
            </Link>
          </div>
        </div>
      ) : null}
    </>
  );
}
