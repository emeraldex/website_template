'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { navLinks, site, route } from '@/templates/corner-house/data/site';
import { CupIcon } from '@/templates/corner-house/components/icons';
import { ButtonLink } from '@/templates/corner-house/components/ui/Button';
import { cx } from '@/templates/corner-house/lib/format';

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile sheet on navigation, and lock the page behind it.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper"
      >
        Skip to content
      </a>

      <header
        className={cx(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled || open
            ? 'border-b border-secondary/25 bg-canvas/95 py-2 backdrop-blur-md'
            : 'border-b border-transparent py-4',
        )}
      >
        <nav className="shell flex items-center justify-between gap-4" aria-label="Main">
          <Link href={route('/')} className="group flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-primary-bright/60 bg-primary-bright text-paper transition-transform duration-500 group-hover:rotate-[-8deg]">
              <CupIcon className="h-6 w-6" />
            </span>
            <span className="leading-none">
              <span className="block font-serif text-[1.15rem] tracking-wide text-ink">
                {site.name}
              </span>
              <span className="mt-1 block text-[0.58rem] uppercase tracking-label text-secondary-deep">
                Est. {site.established} · {site.contact.city}
              </span>
            </span>
          </Link>

          <ul className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cx(
                      'relative py-1 text-[0.92rem] transition-colors duration-200 hover:text-primary-deep',
                      active ? 'text-primary-deep' : 'text-ink',
                    )}
                  >
                    {link.label}
                    <span
                      className={cx(
                        'absolute -bottom-0.5 left-0 h-px bg-primary transition-all duration-300',
                        active ? 'w-full' : 'w-0',
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            <ButtonLink href={route('/reservations')} size="sm" className="hidden sm:inline-flex">
              Book an Event
            </ButtonLink>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-secondary/35 bg-paper lg:hidden"
            >
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
              <span className="flex h-4 w-5 flex-col justify-between">
                <span
                  className={cx(
                    'h-px w-full bg-ink transition-transform duration-300',
                    open && 'translate-y-[7.5px] rotate-45',
                  )}
                />
                <span className={cx('h-px w-full bg-ink transition-opacity', open && 'opacity-0')} />
                <span
                  className={cx(
                    'h-px w-full bg-ink transition-transform duration-300',
                    open && '-translate-y-[7.5px] -rotate-45',
                  )}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="fixed inset-x-0 top-[72px] z-40 h-[calc(100dvh-72px)] overflow-y-auto border-t border-secondary/20 bg-canvas px-5 pb-16 pt-8 lg:hidden"
          >
            <ul className="space-y-1">
              {navLinks.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + index * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className="flex items-center justify-between border-b border-secondary/15 py-4 font-serif text-2xl text-ink"
                  >
                    {link.label}
                    <span className="text-[0.6rem] uppercase tracking-label text-secondary-deep">
                      0{index + 1}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <ButtonLink href={route('/reservations')} size="lg" className="mt-8 w-full">
              Book an Event
            </ButtonLink>
            <p className="mt-8 text-center text-sm text-ink-soft">
              Two cafes in {site.contact.area}, {site.contact.city}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
