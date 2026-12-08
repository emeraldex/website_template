'use client';

import Image from 'next/image';
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  bagSizes,
  beans,
  grindOptions,
  roastBand,
  roastBands,
  type BagSize,
  type Bean,
  type GrindId,
  type RoastBand,
} from '@/templates/ember/data/beans';
import { useCart } from '@/templates/ember/components/cart/CartProvider';
import { RoastMeter } from '@/templates/ember/components/beans/RoastMeter';
import { beanLine } from '@/templates/ember/lib/cart';
import { cx, formatPrice } from '@/templates/ember/lib/format';
import { Check } from 'lucide-react';

function BeanCard({ bean }: { bean: Bean }) {
  const { add } = useCart();
  const [size, setSize] = useState<BagSize>('250g');
  const [grind, setGrind] = useState<GrindId>('whole');
  const [added, setAdded] = useState(false);
  const grindId = `em-grind-${bean.id}`;

  const addToCart = () => {
    add(beanLine(bean, size, grind));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article id={`bean-${bean.id}`} className="flex h-full scroll-mt-28 flex-col border border-ink/15 bg-paper" aria-labelledby={`${grindId}-name`}>
      <div className="relative aspect-[4/3] overflow-hidden border-b border-ink/15">
        <Image src={bean.image} alt={bean.imageAlt} fill sizes="(min-width: 1280px) 28vw, (min-width: 768px) 45vw, 100vw" className="object-cover object-[50%_40%]" />
        <span className="em-mono absolute left-3 top-3 rounded-full bg-canvas/90 px-2.5 py-1 text-[0.7rem] uppercase tracking-[0.12em] text-ink">
          {bean.kind}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="em-label">
          {bean.origin} · {bean.region}
        </p>
        <h3 id={`${grindId}-name`} className="mt-2 text-4xl">
          {bean.name}
        </h3>
        <p className="mt-2 text-ink-soft">{bean.description}</p>

        <dl className="em-mono mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-ink/10 py-4 text-[0.78rem]">
          <div>
            <dt className="uppercase tracking-[0.1em] text-ink-soft">Process</dt>
            <dd className="mt-0.5 text-ink">{bean.process}</dd>
          </div>
          <div>
            <dt className="uppercase tracking-[0.1em] text-ink-soft">Altitude</dt>
            <dd className="mt-0.5 text-ink">{bean.altitude}</dd>
          </div>
          <div>
            <dt className="uppercase tracking-[0.1em] text-ink-soft">Variety</dt>
            <dd className="mt-0.5 text-ink">{bean.variety}</dd>
          </div>
          <div>
            <dt className="uppercase tracking-[0.1em] text-ink-soft">Best for</dt>
            <dd className="mt-0.5 text-ink">{bean.bestFor}</dd>
          </div>
        </dl>

        <RoastMeter level={bean.roast} className="mt-4" />
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tasting notes">
          {bean.notes.map((note) => (
            <li key={note} className="em-chip border-secondary/50">
              {note}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <fieldset>
            <legend className="sr-only">Bag size for {bean.name}</legend>
            <div className="grid grid-cols-2 gap-2">
              {bagSizes.map((s) => (
                <label key={s} className="em-option relative block">
                  <input type="radio" name={`em-size-${bean.id}`} value={s} checked={size === s} onChange={() => setSize(s)} />
                  <span className="em-option-face">
                    <span className="em-mono text-sm text-ink">{s}</span>
                    <span className="em-mono text-sm text-ink">{formatPrice(bean.prices[s])}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <label htmlFor={grindId} className="em-label mt-4 block text-ink-soft">
            Grind
          </label>
          <select id={grindId} value={grind} onChange={(e) => setGrind(e.target.value as GrindId)} className="em-field mt-1.5">
            {grindOptions.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label}
              </option>
            ))}
          </select>
          <button type="button" onClick={addToCart} className="em-btn em-btn-primary mt-4 w-full">
            {added ? (
              <>
                Added <Check className="inline-block h-[1.1em] w-[1.1em] align-[-0.2em]" aria-hidden />
              </>
            ) : (
              `Add ${size} bag · ${formatPrice(bean.prices[size])}`
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

/** Bean cards with a roast-level filter. Bags go into the same pickup order as drinks. */
export function BeanShop() {
  const [band, setBand] = useState<RoastBand | 'all'>('all');
  const reduced = useReducedMotion();
  const shown = beans.filter((bean) => band === 'all' || roastBand(bean.roast) === band);

  return (
    <section aria-labelledby="em-shop-title" className="em-shell py-16 sm:py-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="em-label">Bean shop · 250g &amp; 1kg bags</p>
          <h2 id="em-shop-title" className="mt-3 text-6xl sm:text-7xl">
            Fresh off the drum
          </h2>
        </div>
        <div role="group" aria-label="Filter by roast level" className="flex flex-wrap gap-2">
          {roastBands.map((b) => (
            <button
              key={b.id}
              type="button"
              aria-pressed={band === b.id}
              onClick={() => setBand(b.id)}
              className={cx(
                'em-chip min-h-10 px-4 transition',
                band === b.id ? 'border-primary bg-primary text-canvas' : 'hover:border-primary hover:text-primary',
              )}
            >
              {b.label}
              <span className={cx('text-[0.68rem]', band === b.id ? 'text-canvas' : 'text-ink-soft')}>
                {b.id === 'all' ? beans.length : beans.filter((bean) => roastBand(bean.roast) === b.id).length}
              </span>
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? 'coffee' : 'coffees'}
      </p>
      <motion.ul layout={!reduced} className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((bean) => (
            <motion.li
              key={bean.id}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
            >
              <BeanCard bean={bean} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      <p className="mt-8 text-sm text-ink-soft">
        Bags are added to the same pickup order as your drinks: collect them at the bar. Roast dates are
        printed on every bag; we sell within three weeks of roasting.
      </p>
    </section>
  );
}
