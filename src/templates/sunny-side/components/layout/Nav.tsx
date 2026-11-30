'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { navLinks, route, site } from '@/templates/sunny-side/data/site';
import { EggMark } from '@/templates/sunny-side/components/ui/bits';
import { cx } from '@/templates/sunny-side/lib/format';

const tone: Record<string, string> = {
  yellow: 'rgb(var(--secondary))',
  coral: 'rgb(var(--primary))',
  lilac: 'rgb(var(--lilac))',
  mint: 'rgb(var(--mint))',
};

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const sheetRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    sheetRef.current?.querySelector<HTMLElement>('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (href: string) =>
    href === route('/') ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:border-[3px] focus:border-ink focus:bg-secondary focus:px-5 focus:py-3 focus:font-bold focus:text-ink"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-3 z-50">
        <div className="ss-shell">
          <nav
            aria-label="Main"
            className="ss-card flex items-center justify-between gap-3 rounded-full py-2 pl-2 pr-2 sm:pl-3"
          >
            <Link href={route('/')} className="group flex items-center gap-2 rounded-full pr-2">
              <span className="grid h-11 w-11 place-items-center rounded-full border-[3px] border-ink bg-secondary">
                <EggMark className="ss-wobble-hover h-8 w-8" />
              </span>
              <span className="whitespace-nowrap font-serif text-xl font-semibold leading-none sm:text-2xl">
                {site.shortName}
                <span className="sr-only"> Cafe, home</span>
              </span>
            </Link>

            <ul className="hidden items-center gap-2 lg:flex">
              {navLinks.slice(1).map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={cx(
                        'inline-flex min-h-[2.75rem] items-center rounded-full border-[3px] px-4 font-bold transition-colors',
                        active ? 'border-ink' : 'border-transparent hover:border-ink',
                      )}
                      style={active ? { background: tone[link.colour] } : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <Link href={`${route('/visit')}#book`} className="ss-btn ss-btn-coral ss-btn-sm hidden sm:inline-flex">
                Book a table
              </Link>
              <button
                ref={buttonRef}
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="ss-mobile-menu"
                className="grid h-11 w-11 place-items-center rounded-full border-[3px] border-ink bg-[rgb(var(--lilac))] lg:hidden"
              >
                <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
                <span className="flex h-3.5 w-5 flex-col justify-between" aria-hidden>
                  <span className={cx('h-[3px] w-full rounded bg-ink transition-transform', open && 'translate-y-[5.5px] rotate-45')} />
                  <span className={cx('h-[3px] w-full rounded bg-ink transition-transform', open && '-translate-y-[5.5px] -rotate-45')} />
                </span>
              </button>
            </div>
          </nav>

          <AnimatePresence>
            {open ? (
              <motion.div
                key="sheet"
                id="ss-mobile-menu"
                ref={sheetRef}
                initial={reduced ? false : { opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="ss-card mt-3 p-3 lg:hidden"
              >
                <ul className="grid grid-cols-2 gap-3">
                  {navLinks.map((link, i) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={isActive(link.href) ? 'page' : undefined}
                        className="flex min-h-[5.5rem] flex-col justify-end rounded-[1.25rem] border-[3px] border-ink p-3 font-serif text-xl font-semibold leading-tight shadow-[3px_3px_0_rgb(var(--ink))]"
                        style={{ background: tone[link.colour], transform: `rotate(${i % 2 ? 1 : -1}deg)` }}
                      >
                        {link.label}
                        {isActive(link.href) ? <span className="mt-1 text-xs font-sans font-bold uppercase">You are here</span> : null}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={`${route('/visit')}#book`} className="ss-btn ss-btn-ink mt-4 w-full">
                  Book a table
                </Link>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
