'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { MenuItem } from '@/templates/corner-house/data/menu';
import { menuCategories, isPriceOnRequest } from '@/templates/corner-house/data/menu';
import { TagRow } from '@/templates/corner-house/components/ui/Tag';
import { CloseIcon, PinIcon, SparkIcon } from '@/templates/corner-house/components/icons';
import { cafeAvailabilitySentence } from '@/templates/corner-house/components/menu/CafeAvailability';
import { formatPrice } from '@/templates/corner-house/lib/format';
import { site } from '@/templates/corner-house/data/site';

export function MenuItemModal({
  item,
  onClose,
}: {
  item: MenuItem | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  const category = item ? menuCategories.find((c) => c.id === item.category) : undefined;

  return (
    <AnimatePresence>
      {item ? (
        <motion.div
          key={item.id}
          className="fixed inset-0 z-[60] grid place-items-end overflow-y-auto bg-ink/40 p-0 backdrop-blur-sm sm:place-items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="menu-item-title"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-t-plate border border-secondary/30 bg-paper shadow-lift sm:rounded-card"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-secondary/40 bg-canvas/90 text-ink backdrop-blur transition-colors hover:bg-canvas-deep"
            >
              <CloseIcon className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </button>

            <div className="grid sm:grid-cols-2">
              <div className="relative aspect-[4/3] w-full sm:aspect-auto sm:min-h-[24rem]">
                <Image
                  src={item.image}
                  alt={`${item.name} at ${site.name}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col p-7 sm:p-9">
                <p className="label text-secondary-deep">{category?.name}</p>
                <h2 id="menu-item-title" className="mt-3 font-serif text-[1.9rem] leading-tight">
                  {item.name}
                </h2>
                <p className="mt-3 font-serif text-xl text-primary-deep">
                  {isPriceOnRequest(item) ? 'Priced as displayed' : formatPrice(item.price)}
                </p>

                {item.description ? (
                  <p className="mt-5 text-[0.98rem] leading-[1.8] text-ink-soft">
                    {item.description}
                  </p>
                ) : null}

                {item.note ? (
                  <p className="mt-5 flex gap-3 rounded-tile border border-secondary/25 bg-canvas p-4 text-[0.88rem] leading-relaxed text-ink-soft">
                    <SparkIcon className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                    <span>{item.note}</span>
                  </p>
                ) : null}

                <TagRow tags={item.tags} className="mt-6" />

                <p className="mt-5 flex gap-2.5 text-[0.9rem] text-ink">
                  <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-secondary-deep" />
                  <span>{cafeAvailabilitySentence(item)}</span>
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
