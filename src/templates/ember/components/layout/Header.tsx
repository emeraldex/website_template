'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { navLinks, route, site } from '@/templates/ember/data/site';
import { OpenStatus } from '@/templates/ember/components/OpenStatus';
import { useCart } from '@/templates/ember/components/cart/CartProvider';
import { BagIcon, FlameIcon } from '@/templates/ember/components/icons';
import { useModal } from '@/templates/ember/lib/hooks';
import { cx } from '@/templates/ember/lib/format';

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cx('flex items-center gap-2', className)}>
      <FlameIcon className="h-6 w-6 text-primary" />
      <span className="font-serif text-[1.65rem] uppercase leading-none tracking-[0.04em] text-ink">Ember</span>
      <span className="em-mono mt-0.5 hidden text-[0.62rem] uppercase leading-[1.1] tracking-[0.16em] text-ink-soft sm:block">
        Coffee
        <br />
        Roasters
      </span>
    </span>
  );
}

function CartButton() {
  const { count, ready, setOpen, addedTick } = useCart();
  const reduced = useReducedMotion();
  const shown = ready ? count : 0;
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="relative grid h-11 w-11 place-items-center rounded-full border border-ink/25 text-ink transition hover:border-primary hover:text-primary"
      aria-label={`Your order, ${shown} ${shown === 1 ? 'item' : 'items'}`}
      data-cart-button
    >
      <BagIcon className="h-5 w-5" />
      <AnimatePresence>
        {shown > 0 ? (
          <motion.span
            key={addedTick}
            initial={reduced ? false : { scale: 0.4 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 18 }}
            aria-hidden
            className="em-mono absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[0.68rem] font-bold text-canvas"
          >
            {shown}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </button>
  );
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sheet = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useModal(sheet, menuOpen, () => setMenuOpen(false));
  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) => {
    const path = href.split('#')[0];
    if (href.includes('#')) return false;
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <>
      <a
        href="#main"
        className="em-btn em-btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[90] focus:px-5 focus:py-3"
      >
        Skip to content
      </a>
      <header
        className={cx(
          'sticky top-0 z-50 h-[var(--em-header-h)] border-b transition-colors duration-300',
          scrolled || menuOpen ? 'border-ink/15 bg-canvas/90 backdrop-blur-md' : 'border-transparent bg-canvas/0',
        )}
      >
        <nav className="em-shell flex h-full items-center justify-between gap-4" aria-label="Main">
          <Link href={route('/')} className="shrink-0 rounded" aria-label={`${site.name}, home`}>
            <Wordmark />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={cx(
                    'em-mono rounded-full px-3.5 py-2 text-[0.78rem] uppercase tracking-[0.12em] transition-colors hover:text-primary',
                    isActive(link.href) ? 'text-primary' : 'text-ink',
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link href={route('/menu')} className="em-btn em-btn-primary hidden sm:inline-flex">
              Order ahead
            </Link>
            <CartButton />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="em-mobile-menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-ink/25 lg:hidden"
            >
              <span className="sr-only">Open menu</span>
              <span aria-hidden className="flex h-3 w-5 flex-col justify-between">
                <span className="h-[2px] w-full bg-ink" />
                <span className="h-[2px] w-3/5 self-end bg-ink" />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            ref={sheet}
            id="em-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-canvas px-5 pb-28 pt-4 lg:hidden"
          >
            <div className="flex h-12 items-center justify-between">
              <Wordmark />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="em-btn em-btn-ghost min-h-11 px-4"
              >
                Close
              </button>
            </div>
            <ul className="mt-10 space-y-1">
              {[{ href: route('/'), label: 'Home' }, ...navLinks].map((link, i) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline justify-between border-b border-ink/15 py-3 font-serif text-5xl uppercase text-ink hover:text-primary"
                  >
                    {link.label}
                    <span className="em-label">0{i + 1}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={route('/menu')} onClick={() => setMenuOpen(false)} className="em-btn em-btn-primary mt-8 w-full">
              Order ahead
            </Link>
            <OpenStatus className="mt-6 justify-center" />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
