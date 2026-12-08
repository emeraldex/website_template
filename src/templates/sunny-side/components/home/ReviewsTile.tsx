'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { reviews } from '@/templates/sunny-side/data/content';
import { Star } from 'lucide-react';
import { Icon } from '@/templates/sunny-side/components/ui/icon';

/** Review carousel: manual only (no auto-advance), with the current slide announced politely. */
export function ReviewsTile() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const review = reviews[index];
  const go = (delta: number) => setIndex((i) => (i + delta + reviews.length) % reviews.length);

  return (
    <section aria-roledescription="carousel" aria-labelledby="ss-reviews-title" className="flex h-full flex-col p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 id="ss-reviews-title" className="text-2xl">
          Happy tummies
        </h2>
        <p className="text-xl tracking-tight text-primary-deep" aria-label={`${review.stars} out of 5 stars`}>
          {Array.from({ length: review.stars }, (_, i) => (
            <Icon key={i} icon={Star} className="fill-current" />
          ))}
        </p>
      </div>
      <div className="relative mt-4 flex-1" aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={index}
            initial={reduced ? false : { opacity: 0, rotate: -2, y: 10 }}
            animate={{ opacity: 1, rotate: 0, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, rotate: 2, y: -10 }}
            transition={{ duration: 0.22 }}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${reviews.length}`}
          >
            <blockquote className="font-serif text-xl font-medium leading-snug">“{review.quote}”</blockquote>
            <figcaption className="mt-3 text-sm font-bold">
              {review.name} · {review.context}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="text-xs font-bold uppercase text-ink-soft">Placeholder reviews</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(-1)} className="ss-btn ss-btn-paper ss-btn-sm h-11 w-11 p-0" aria-label="Previous review">
            <span aria-hidden>←</span>
          </button>
          <button type="button" onClick={() => go(1)} className="ss-btn ss-btn-sm h-11 w-11 p-0" aria-label="Next review">
            <span aria-hidden>→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
