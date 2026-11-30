'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CloseIcon } from '@/templates/corner-house/components/icons';
import { cx } from '@/templates/corner-house/lib/format';

type Photo = { src: string; alt: string };

/**
 * A photo grid; tapping a photo opens it full size, with previous/next
 * buttons, arrow keys and Escape. On wider screens the first photo takes a
 * 2×2 block, so galleries of 6, 9 or 12 photos fill every row.
 */
export function CafeGallery({ photos, cafeName }: { photos: Photo[]; cafeName: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setOpen(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback(
    (by: number) => setOpen((i) => (i === null ? i : (i + by + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, close, step]);

  const current = open === null ? null : photos[open];

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
        {photos.map((photo, index) => (
          <li
            key={photo.src}
            className={cx(index === 0 && 'md:col-span-2 md:row-span-2')}
          >
            <button
              type="button"
              onClick={(event) => {
                lastTrigger.current = event.currentTarget;
                setOpen(index);
              }}
              className="group relative block aspect-square h-full w-full overflow-hidden rounded-tile border border-secondary/25 bg-canvas-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={index === 0 ? '(max-width: 768px) 46vw, 62vw' : '(max-width: 768px) 46vw, 31vw'}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span className="sr-only">Open photo {index + 1} of {photos.length}</span>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {current && open !== null ? (
          <motion.div
            key="lightbox"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${cafeName} photos`}
              className="relative flex h-full w-full max-w-5xl flex-col"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 pb-3 text-paper">
                <p className="text-[0.85rem] tabular-nums text-paper/80" aria-live="polite">
                  {open + 1} / {photos.length}
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  className="grid h-11 w-11 place-items-center rounded-full border border-paper/30 bg-ink/40 transition-colors hover:bg-ink/70"
                >
                  <CloseIcon className="h-4 w-4" />
                  <span className="sr-only">Close</span>
                </button>
              </div>

              <div className="relative min-h-0 flex-1">
                <Image
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-contain"
                />
              </div>

              <p className="pt-3 text-center text-[0.9rem] text-paper/85">{current.alt}</p>

              {photos.length > 1 ? (
                <>
                  <LightboxArrow direction="previous" onClick={() => step(-1)} />
                  <LightboxArrow direction="next" onClick={() => step(1)} />
                </>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function LightboxArrow({ direction, onClick }: { direction: 'previous' | 'next'; onClick: () => void }) {
  const next = direction === 'next';
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        'absolute top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-paper/30 bg-ink/50 text-paper transition-colors hover:bg-ink/80',
        next ? 'right-1 sm:-right-4' : 'left-1 sm:-left-4',
      )}
    >
      <svg aria-hidden viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d={next ? 'M6 3l5 5-5 5' : 'M10 3 5 8l5 5'} />
      </svg>
      <span className="sr-only">{next ? 'Next photo' : 'Previous photo'}</span>
    </button>
  );
}
