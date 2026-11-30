'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { beans } from '@/templates/ember/data/beans';
import { route } from '@/templates/ember/data/site';
import { formatPrice } from '@/templates/ember/lib/format';
import { RoastMeter } from '@/templates/ember/components/beans/RoastMeter';
import { ArrowIcon } from '@/templates/ember/components/icons';

/** Horizontally scrolling single origins, with prev/next buttons and scroll-snap. */
export function BeanCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const singles = beans.filter((bean) => bean.kind === 'Single origin');

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('li');
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * step, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <section aria-labelledby="em-shelf-title" className="py-20 sm:py-28">
      <div className="em-shell flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="em-label">02 — On the shelf</p>
          <h2 id="em-shelf-title" className="mt-3 text-6xl sm:text-7xl lg:text-8xl">
            Single origins
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <Link href={route('/beans')} className="em-mono mr-2 text-[0.78rem] uppercase tracking-[0.12em] text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
            All beans &amp; blends
          </Link>
          <button
            type="button"
            onClick={() => scroll(-1)}
            disabled={edges.start}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/30 text-ink transition hover:border-primary hover:text-primary disabled:opacity-30"
          >
            <ArrowIcon dir="left" className="h-5 w-5" />
            <span className="sr-only">Previous coffees</span>
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            disabled={edges.end}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/30 text-ink transition hover:border-primary hover:text-primary disabled:opacity-30"
          >
            <ArrowIcon className="h-5 w-5" />
            <span className="sr-only">Next coffees</span>
          </button>
        </div>
      </div>

      <ul
        ref={track}
        onScroll={update}
        className="em-carousel mt-10 flex gap-5 overflow-x-auto scroll-px-5 px-5 pb-4 sm:scroll-px-8 sm:px-8 xl:scroll-px-[max(3rem,calc((100vw_-_88rem)/2_+_3rem))] xl:px-[max(3rem,calc((100vw_-_88rem)/2_+_3rem))]"
        aria-label="Single-origin coffees"
      >
        {singles.map((bean, i) => (
          <li key={bean.id} className="w-[78vw] max-w-[22rem] shrink-0 sm:w-[20rem]">
            <Link href={`${route('/beans')}#bean-${bean.id}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden border border-ink/15 bg-paper">
                <Image
                  src={bean.image}
                  alt={bean.imageAlt}
                  fill
                  sizes="(min-width: 640px) 20rem, 78vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                />
                <span className="em-mono absolute left-3 top-3 rounded-full bg-canvas/85 px-2.5 py-1 text-[0.7rem] uppercase tracking-[0.12em] text-ink">
                  {String(i + 1).padStart(2, '0')} / {bean.origin}
                </span>
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-3xl transition-colors group-hover:text-primary">{bean.name}</h3>
                  <p className="mt-1 text-sm text-ink-soft">
                    {bean.region} · {bean.process}
                  </p>
                </div>
                <p className="em-mono shrink-0 pt-1 text-sm text-ink">{formatPrice(bean.prices['250g'])}</p>
              </div>
              <RoastMeter level={bean.roast} className="mt-3" />
              <p className="mt-3 text-sm text-ink">{bean.notes.join(' · ')}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
