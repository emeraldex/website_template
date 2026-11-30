'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { route, site } from '@/templates/ember/data/site';
import { OpenStatus } from '@/templates/ember/components/OpenStatus';
import { ArrowIcon } from '@/templates/ember/components/icons';
import { Ticker } from '@/templates/ember/components/home/Ticker';

const lines = [
  { text: 'Roasted late.', className: 'text-ink' },
  { text: 'Poured later.', className: 'text-primary' },
];

export function Hero() {
  const reduced = useReducedMotion();
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section aria-labelledby="em-hero-title" className="relative flex min-h-[calc(100svh-var(--em-header-h))] flex-col">
      <div aria-hidden className="em-glow -right-[20vw] top-[-10vh] h-[80vh] w-[80vh] opacity-70" />
      <div className="em-shell relative flex flex-1 flex-col pb-10 pt-6 lg:pt-10">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-ink/15 pb-4">
          <OpenStatus size="lg" />
          <p className="em-label">
            {site.address.area}, {site.address.city} · Est. {site.established}
          </p>
        </div>

        <div className="grid flex-1 items-center gap-8 pt-8 lg:grid-cols-12 lg:gap-10 lg:pt-10">
          <div className="lg:col-span-8 xl:col-span-9">
            <p className="em-label text-primary">Specialty roastery · late-night espresso bar</p>
            <h1 id="em-hero-title" className="mt-4 text-[clamp(4rem,19vw,7rem)] leading-[0.86] sm:text-[clamp(5rem,15vw,9rem)] lg:text-[clamp(6rem,9.6vw,11.5rem)]">
              {lines.map((line, i) => (
                <span key={line.text} className="block overflow-hidden pb-[0.04em]">
                  <motion.span
                    className={`block ${line.className}`}
                    initial={reduced ? false : { y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease }}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease }}
              className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mt-10"
            >
              <p className="max-w-md text-lg leading-snug text-ink-soft">
                Single origins roasted on site twice a week, pulled on the bar until midnight, and
                until 1am on Friday and Saturday. Order ahead and skip the queue.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href={route('/menu')} className="em-btn em-btn-primary">
                  Order ahead <ArrowIcon className="h-4 w-4" />
                </Link>
                <Link href={route('/beans')} className="em-btn em-btn-ghost">
                  Shop beans
                </Link>
              </div>
            </motion.div>
          </div>

          <motion.figure
            initial={reduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease }}
            className="relative mx-auto w-full max-w-sm lg:col-span-4 lg:max-w-none xl:col-span-3"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] border border-ink/15">
              <Image
                src="/images/ember/hero.svg"
                alt="Illustration: a two-group espresso machine pulling two shots into white cups, lit by a warm orange glow."
                fill
                priority
                sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, 384px"
                className="object-cover"
              />
            </div>
            <figcaption className="em-label mt-3">
              On the bar: Night Shift, 18g in · 38g out
            </figcaption>
          </motion.figure>
        </div>
      </div>
      <Ticker />
    </section>
  );
}
