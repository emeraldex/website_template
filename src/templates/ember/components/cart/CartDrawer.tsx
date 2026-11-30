'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCart } from '@/templates/ember/components/cart/CartProvider';
import { BagIcon, CloseIcon, MinusIcon, PlusIcon, TrashIcon } from '@/templates/ember/components/icons';
import { hours, lastOrderMinutes, pickupLeadMinutes, pickupStepMinutes } from '@/templates/ember/data/hours';
import { fullAddress, route, site } from '@/templates/ember/data/site';
import { lineTotal, orderNumber, type CartLine } from '@/templates/ember/lib/cart';
import { cx, formatPrice } from '@/templates/ember/lib/format';
import { pickupSlots, zonedNow, type PickupSlot } from '@/templates/ember/lib/hours';
import { useModal } from '@/templates/ember/lib/hooks';

type View = 'cart' | 'checkout' | 'done';

type Confirmation = {
  number: string;
  name: string;
  pickup: string;
  lines: CartLine[];
  subtotal: number;
};

const checkoutSchema = z.object({
  name: z.string().trim().min(2, 'Tell us a name to call out at the bar.').max(40, 'Keep it under 40 characters.'),
  pickup: z.string().min(1, 'Choose a pickup time.'),
  note: z.string().max(140, 'Keep notes under 140 characters.').optional(),
});
type CheckoutValues = z.infer<typeof checkoutSchema>;

function QtyStepper({ line }: { line: CartLine }) {
  const { dispatch } = useCart();
  return (
    <div className="flex items-center rounded-full border border-ink/25" role="group" aria-label={`Quantity of ${line.name}`}>
      <button
        type="button"
        className="grid h-9 w-9 place-items-center rounded-full text-ink hover:text-primary"
        onClick={() => dispatch({ type: 'setQty', key: line.key, qty: line.qty - 1 })}
        aria-label={line.qty === 1 ? `Remove ${line.name}` : `One fewer ${line.name}`}
      >
        <MinusIcon className="h-4 w-4" />
      </button>
      <span className="em-mono w-7 text-center text-sm" aria-live="polite">
        {line.qty}
      </span>
      <button
        type="button"
        className="grid h-9 w-9 place-items-center rounded-full text-ink hover:text-primary disabled:opacity-40"
        onClick={() => dispatch({ type: 'setQty', key: line.key, qty: line.qty + 1 })}
        disabled={line.qty >= 20}
        aria-label={`One more ${line.name}`}
      >
        <PlusIcon className="h-4 w-4" />
      </button>
    </div>
  );
}

function DemoNote({ className }: { className?: string }) {
  return (
    <p className={cx('rounded-lg border border-secondary/40 bg-secondary-soft px-3 py-2.5 text-[0.82rem] leading-snug text-ink', className)}>
      <span className="em-label mr-1.5 text-secondary">Demo</span>
      Nothing is sent and no payment is taken. On a live site you’d pay at the counter when you collect.
    </p>
  );
}

function CartView({ onCheckout }: { onCheckout: () => void }) {
  const { lines, subtotal, dispatch, setOpen } = useCart();

  if (lines.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <BagIcon className="h-12 w-12 text-secondary" />
        <p className="mt-5 font-serif text-4xl uppercase">Nothing here yet</p>
        <p className="mt-3 max-w-xs text-ink-soft">Build a drink from the board or grab a bag of beans.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href={route('/menu')} onClick={() => setOpen(false)} className="em-btn em-btn-primary">
            See the board
          </Link>
          <Link href={route('/beans')} onClick={() => setOpen(false)} className="em-btn em-btn-ghost">
            Shop beans
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-5 sm:px-6">
        {lines.map((line) => (
          <li key={line.key} className="flex gap-4 py-4">
            <div className="min-w-0 flex-1">
              <p className="font-medium leading-tight text-ink">{line.name}</p>
              {line.details.length > 0 ? (
                <p className="mt-1 text-[0.85rem] leading-snug text-ink-soft">{line.details.join(' · ')}</p>
              ) : null}
              <div className="mt-3 flex items-center gap-3">
                <QtyStepper line={line} />
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'remove', key: line.key })}
                  className="em-mono inline-flex min-h-9 items-center gap-1.5 rounded px-1 text-[0.72rem] uppercase tracking-[0.1em] text-ink-soft hover:text-primary"
                >
                  <TrashIcon className="h-4 w-4" />
                  Remove<span className="sr-only"> {line.name}</span>
                </button>
              </div>
            </div>
            <p className="em-mono shrink-0 text-sm text-ink">{formatPrice(lineTotal(line))}</p>
          </li>
        ))}
      </ul>
      <div className="border-t border-ink/15 px-5 pb-6 pt-4 sm:px-6">
        <div className="flex items-baseline justify-between">
          <span className="em-label">Subtotal</span>
          <span className="em-mono text-xl text-ink">{formatPrice(subtotal)}</span>
        </div>
        <p className="mt-1 text-[0.8rem] text-ink-soft">Prices in ringgit (RM). Pickup only, from {site.address.street}.</p>
        <button type="button" onClick={onCheckout} className="em-btn em-btn-primary mt-4 w-full">
          Choose pickup time
        </button>
      </div>
    </>
  );
}

function CheckoutView({ onBack, onDone }: { onBack: () => void; onDone: (c: Confirmation) => void }) {
  const { lines, subtotal, dispatch } = useCart();
  // Worked out when checkout opens; the slots are in the roastery's timezone.
  const [slots] = useState<PickupSlot[]>(() =>
    pickupSlots(hours, zonedNow(new Date(), site.timeZone), {
      lead: pickupLeadMinutes,
      step: pickupStepMinutes,
      lastOrder: lastOrderMinutes,
    }),
  );
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { name: '', pickup: slots[0]?.value ?? '', note: '' },
  });

  const submit = (values: CheckoutValues) => {
    const slot = slots.find((s) => s.value === values.pickup);
    onDone({
      number: orderNumber(),
      name: values.name.trim(),
      pickup: slot?.label ?? '',
      lines,
      subtotal,
    });
    dispatch({ type: 'clear' });
  };

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="flex flex-1 flex-col overflow-y-auto px-5 pb-6 sm:px-6">
      <DemoNote className="mt-1" />
      <div className="mt-6">
        <label htmlFor="em-name" className="em-label block text-ink">
          Name for the order
        </label>
        <input
          id="em-name"
          type="text"
          autoComplete="given-name"
          data-autofocus
          className="em-field mt-2"
          aria-invalid={errors.name ? 'true' : 'false'}
          aria-describedby={errors.name ? 'em-name-error' : undefined}
          {...register('name')}
        />
        {errors.name ? (
          <p id="em-name-error" className="mt-1.5 text-sm text-primary-bright">
            {errors.name.message}
          </p>
        ) : null}
      </div>
      <div className="mt-5">
        <label htmlFor="em-pickup" className="em-label block text-ink">
          Pickup time
        </label>
        <select
          id="em-pickup"
          className="em-field mt-2"
          aria-invalid={errors.pickup ? 'true' : 'false'}
          aria-describedby="em-pickup-help"
          {...register('pickup')}
        >
          {slots.map((slot) => (
            <option key={slot.value} value={slot.value}>
              {slot.label}
            </option>
          ))}
        </select>
        <p id="em-pickup-help" className="mt-1.5 text-[0.82rem] text-ink-soft">
          {errors.pickup?.message ??
            `Times in ${site.address.city} time, ${pickupLeadMinutes} minutes out at the earliest, until ${lastOrderMinutes} minutes before close.`}
        </p>
      </div>
      <div className="mt-5">
        <label htmlFor="em-note" className="em-label block text-ink">
          Note for the bar <span className="normal-case tracking-normal text-ink-soft">(optional)</span>
        </label>
        <textarea
          id="em-note"
          rows={2}
          className="em-field mt-2 resize-none"
          placeholder="Extra hot, please"
          aria-invalid={errors.note ? 'true' : 'false'}
          {...register('note')}
        />
        {errors.note ? <p className="mt-1.5 text-sm text-primary-bright">{errors.note.message}</p> : null}
      </div>

      <div className="mt-auto pt-6">
        <div className="flex items-baseline justify-between border-t border-ink/15 pt-4">
          <span className="em-label">To pay in store</span>
          <span className="em-mono text-xl text-ink">{formatPrice(subtotal)}</span>
        </div>
        <div className="mt-4 flex gap-3">
          <button type="button" onClick={onBack} className="em-btn em-btn-ghost">
            Back
          </button>
          <button type="submit" disabled={isSubmitting || slots.length === 0} className="em-btn em-btn-primary flex-1">
            Place demo order
          </button>
        </div>
      </div>
    </form>
  );
}

function DoneView({ confirmation, onClose }: { confirmation: Confirmation; onClose: () => void }) {
  return (
    <div className="flex flex-1 flex-col overflow-y-auto px-5 pb-6 sm:px-6">
      <div className="mt-2 text-canvas">
        <div className="em-receipt rounded-t-md px-5 pb-5 pt-6">
          <p className="em-mono text-[0.72rem] uppercase tracking-[0.14em] text-secondary-deep">Order number</p>
          <p className="mt-1 font-serif text-6xl uppercase leading-none text-canvas" data-testid="order-number">
            {confirmation.number}
          </p>
          <p className="mt-4 text-[0.95rem] leading-snug">
            Thanks, {confirmation.name}. Your order is pencilled in for <strong>{confirmation.pickup}</strong>.
          </p>
          <ul className="em-mono mt-5 space-y-1.5 border-t border-dashed border-canvas/30 pt-4 text-[0.8rem]">
            {confirmation.lines.map((line) => (
              <li key={line.key} className="flex justify-between gap-3">
                <span>
                  {line.qty} × {line.name}
                </span>
                <span>{formatPrice(lineTotal(line))}</span>
              </li>
            ))}
          </ul>
          <p className="em-mono mt-4 flex justify-between border-t border-dashed border-canvas/30 pt-3 text-sm font-bold">
            <span>Pay in store</span>
            <span>{formatPrice(confirmation.subtotal)}</span>
          </p>
          <p className="mt-4 text-[0.8rem] leading-snug text-secondary-deep">
            Collect from the pickup shelf at {fullAddress}.
          </p>
        </div>
        <div className="em-receipt-edge" aria-hidden />
      </div>
      <DemoNote className="mt-5" />
      <button type="button" onClick={onClose} className="em-btn em-btn-primary mt-auto w-full">
        Done
      </button>
    </div>
  );
}

/** The cart, checkout and confirmation, in one right-hand drawer. */
export function CartDrawer() {
  const { open, setOpen, count } = useCart();
  const [view, setView] = useState<View>('cart');
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();

  const close = () => setOpen(false);
  useModal(panel, open, close);

  // Once the drawer has closed, the next open starts from the cart again.
  useEffect(() => {
    if (!open) {
      const t = window.setTimeout(() => {
        setView('cart');
        setConfirmation(null);
      }, 300);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  const go = (next: View) => {
    setView(next);
    window.requestAnimationFrame(() => heading.current?.focus());
  };

  const title = view === 'cart' ? 'Your order' : view === 'checkout' ? 'Pickup details' : 'Order placed';

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[85]">
          <motion.div
            className="absolute inset-0 bg-black/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            aria-hidden
          />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="em-cart-title"
            initial={reduced ? { opacity: 0 } : { x: '100%' }}
            animate={reduced ? { opacity: 1 } : { x: 0 }}
            exit={reduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ type: 'tween', duration: 0.32, ease: [0.22, 0.61, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-ink/15 bg-paper shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 pb-4 pt-5 sm:px-6">
              <div>
                <p className="em-label">{view === 'cart' ? `${count} ${count === 1 ? 'item' : 'items'}` : 'Order ahead'}</p>
                <h2 id="em-cart-title" ref={heading} tabIndex={-1} className="mt-1 text-4xl outline-none">
                  {title}
                </h2>
              </div>
              <button
                type="button"
                onClick={close}
                className="grid h-11 w-11 place-items-center rounded-full border border-ink/25 text-ink hover:border-primary hover:text-primary"
              >
                <CloseIcon className="h-5 w-5" />
                <span className="sr-only">Close order</span>
              </button>
            </div>
            {view === 'cart' ? <CartView onCheckout={() => go('checkout')} /> : null}
            {view === 'checkout' ? (
              <CheckoutView
                onBack={() => go('cart')}
                onDone={(c) => {
                  setConfirmation(c);
                  go('done');
                }}
              />
            ) : null}
            {view === 'done' && confirmation ? <DoneView confirmation={confirmation} onClose={close} /> : null}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

/**
 * A floating order button, bottom-right (the bottom-left corner belongs to the
 * gallery's "All templates" pill), and a short "added" toast above it.
 */
export function FloatingCart() {
  const { count, subtotal, ready, setOpen, open, addedTick } = useCart();
  const [toast, setToast] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (addedTick === 0) return;
    setToast(true);
    const t = window.setTimeout(() => setToast(false), 3200);
    return () => window.clearTimeout(t);
  }, [addedTick]);

  if (!ready || open) return null;

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-2">
      <AnimatePresence>
        {toast ? (
          <motion.div
            key={addedTick}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="em-mono pointer-events-auto rounded-full border border-primary/50 bg-paper px-4 py-2 text-[0.75rem] uppercase tracking-[0.1em] text-ink shadow-xl"
            aria-hidden
          >
            Added to your order
          </motion.div>
        ) : null}
      </AnimatePresence>
      {count > 0 ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="pointer-events-auto relative grid h-14 w-14 place-items-center rounded-full bg-primary text-canvas shadow-[0_10px_40px_-8px_rgb(255_106_43/0.6)] transition hover:bg-primary-bright md:hidden"
          aria-label={`View order: ${count} ${count === 1 ? 'item' : 'items'}, ${formatPrice(subtotal)}`}
        >
          <BagIcon className="h-6 w-6" />
          <span
            aria-hidden
            className="em-mono absolute -right-0.5 -top-0.5 grid h-6 min-w-6 place-items-center rounded-full border-2 border-primary bg-canvas px-1 text-[0.7rem] font-bold text-ink"
          >
            {count}
          </span>
        </button>
      ) : null}
    </div>
  );
}
