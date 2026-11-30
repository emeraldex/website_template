'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { optionGroups, type MenuItem } from '@/templates/ember/data/menu';
import { useCart } from '@/templates/ember/components/cart/CartProvider';
import { CloseIcon, MinusIcon, PlusIcon } from '@/templates/ember/components/icons';
import { defaultSelection, drinkLine, drinkUnitPrice, MAX_QTY, type Selection } from '@/templates/ember/lib/cart';
import { formatDelta, formatPrice } from '@/templates/ember/lib/format';
import { useModal } from '@/templates/ember/lib/hooks';

function Builder({ item, onClose }: { item: MenuItem; onClose: () => void }) {
  const { add } = useCart();
  const [selection, setSelection] = useState<Selection>(() => defaultSelection(item));
  const [qty, setQty] = useState(1);
  const unit = drinkUnitPrice(item, selection);
  const reduced = useReducedMotion();

  const setSingle = (group: string, id: string) => setSelection((s) => ({ ...s, [group]: id }));
  const toggleMulti = (group: string, id: string) =>
    setSelection((s) => {
      const current = (s[group as keyof Selection] as string[] | undefined) ?? [];
      return { ...s, [group]: current.includes(id) ? current.filter((x) => x !== id) : [...current, id] };
    });

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    add(drinkLine(item, selection, qty));
    onClose();
  };

  return (
    <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 overflow-y-auto px-5 pb-6 sm:px-7">
        <p className="text-ink-soft">{item.description}</p>
        {item.options.length === 0 ? (
          <p className="em-mono mt-6 text-[0.8rem] uppercase tracking-[0.1em] text-secondary">From the counter · no options</p>
        ) : null}
        {item.options.map((groupId) => {
          const group = optionGroups[groupId];
          const name = `em-${item.id}-${group.id}`;
          return (
            <fieldset key={group.id} className="mt-7">
              <legend className="em-label text-ink">
                {group.label}
                {group.type === 'multi' ? <span className="ml-2 normal-case tracking-normal text-ink-soft">(any)</span> : null}
              </legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {group.choices.map((choice) => {
                  const checked =
                    group.type === 'single'
                      ? selection[group.id] === choice.id
                      : ((selection[group.id] as string[] | undefined) ?? []).includes(choice.id);
                  return (
                    <label key={choice.id} className="em-option relative block">
                      <input
                        type={group.type === 'single' ? 'radio' : 'checkbox'}
                        name={name}
                        value={choice.id}
                        checked={checked}
                        onChange={() => (group.type === 'single' ? setSingle(group.id, choice.id) : toggleMulti(group.id, choice.id))}
                      />
                      <span className="em-option-face">
                        <span className="text-[0.95rem] text-ink">{choice.label}</span>
                        <span className="em-mono text-[0.75rem] text-ink-soft">{formatDelta(choice.delta)}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-ink/15 px-5 py-4 sm:px-7">
        <div className="flex items-center rounded-full border border-ink/25" role="group" aria-label="Quantity">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            disabled={qty <= 1}
            className="grid h-11 w-11 place-items-center rounded-full disabled:opacity-40"
            aria-label="One fewer"
          >
            <MinusIcon className="h-4 w-4" />
          </button>
          <span className="em-mono w-6 text-center" aria-live="polite" aria-label={`Quantity ${qty}`}>
            {qty}
          </span>
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}
            disabled={qty >= MAX_QTY}
            className="grid h-11 w-11 place-items-center rounded-full disabled:opacity-40"
            aria-label="One more"
          >
            <PlusIcon className="h-4 w-4" />
          </button>
        </div>
        <button type="submit" className="em-btn em-btn-primary flex-1">
          <span>Add to order</span>
          <span aria-hidden>·</span>
          <span className="relative inline-block overflow-hidden tabular-nums">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={unit * qty}
                initial={reduced ? false : { y: '100%' }}
                animate={{ y: 0 }}
                exit={reduced ? undefined : { y: '-100%' }}
                transition={{ duration: 0.2 }}
                className="block"
              >
                {formatPrice(unit * qty)}
              </motion.span>
            </AnimatePresence>
          </span>
        </button>
        <p className="sr-only" aria-live="polite">
          Price {formatPrice(unit * qty)}
        </p>
      </div>
    </form>
  );
}

/** The drink builder, as a modal dialog (a bottom sheet on phones). */
export function DrinkBuilder({ item, onClose }: { item: MenuItem | null; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useModal(panel, !!item, onClose);

  return (
    <AnimatePresence>
      {item ? (
        <div className="fixed inset-0 z-[85] flex items-end justify-center sm:items-center sm:p-6">
          <motion.div
            className="absolute inset-0 bg-black/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="em-builder-title"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
            className="relative flex max-h-[92dvh] w-full max-w-xl flex-col rounded-t-2xl border border-ink/15 bg-paper shadow-2xl sm:rounded-2xl"
          >
            <div className="flex items-start justify-between gap-4 px-5 pb-3 pt-5 sm:px-7 sm:pt-6">
              <div>
                <p className="em-label">Build your drink · from {formatPrice(item.price)}</p>
                <h2 id="em-builder-title" className="mt-2 text-5xl">
                  {item.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/25 hover:border-primary hover:text-primary"
              >
                <CloseIcon className="h-5 w-5" />
                <span className="sr-only">Close</span>
              </button>
            </div>
            <Builder key={item.id} item={item} onClose={onClose} />
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
