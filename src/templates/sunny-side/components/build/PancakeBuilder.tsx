'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  MAX_SAUCES,
  MAX_TOPPINGS,
  bases,
  extraSauce,
  sauces,
  sides,
  stackPricing,
  toppings,
} from '@/templates/sunny-side/data/builder';
import { route, site } from '@/templates/sunny-side/data/site';
import {
  clampHeight,
  freshStack,
  priceLines,
  stackSummary,
  toggleSauce,
  toggleTopping,
  totalCents,
  type Stack,
} from '@/templates/sunny-side/lib/builder';
import { cx, formatPrice } from '@/templates/sunny-side/lib/format';
import { PancakePreview } from '@/templates/sunny-side/components/build/PancakePreview';
import { Sticker } from '@/templates/sunny-side/components/ui/bits';
import { Check } from 'lucide-react';
import { Icon } from '@/templates/sunny-side/components/ui/icon';
import { SideSwatch, ToppingSwatch } from '@/templates/sunny-side/components/build/PancakePreview';

const STEPS = [
  { id: 'base', label: 'Batter' },
  { id: 'height', label: 'Height' },
  { id: 'toppings', label: 'Toppings' },
  { id: 'sauces', label: 'Sauces' },
  { id: 'side', label: 'Side' },
  { id: 'review', label: 'Done!' },
] as const;

const money = (cents: number) => formatPrice(cents / 100);
const plus = (amount: number) => (amount > 0 ? `+${formatPrice(amount)}` : 'included');

function StepHeading({ n, title, hint }: { n: number; title: string; hint?: ReactNode }) {
  return (
    <div className="mb-5">
      <p className="ss-eyebrow text-primary-deep">Step {n} of 5</p>
      <h2 tabIndex={-1} className="mt-1 text-3xl sm:text-4xl">
        {title}
      </h2>
      {hint ? <p className="mt-2 text-ink-soft">{hint}</p> : null}
    </div>
  );
}

export function PancakeBuilder() {
  const [stack, setStack] = useState<Stack>(freshStack);
  const [step, setStep] = useState(0);
  const [announce, setAnnounce] = useState('');
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [ordered, setOrdered] = useState(false);
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const lines = priceLines(stack);
  const total = totalCents(stack);
  const summary = stackSummary(stack);

  // Move focus to the new step's heading so keyboard and screen-reader users follow along.
  const prevStep = useRef(step);
  useEffect(() => {
    if (prevStep.current === step) return;
    prevStep.current = step;
    panelRef.current?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
    // If the top of the panel has scrolled under the nav, bring it back into view.
    const top = panelRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 90) window.scrollBy({ top: top - 100, behavior: reduced ? 'auto' : 'smooth' });
  }, [step, reduced]);
  useEffect(() => {
    firstRender.current = false;
  }, []);

  useEffect(() => {
    setCopyState('idle');
    setOrdered(false);
  }, [stack]);

  const update = (next: Stack, message?: string) => {
    setStack(next);
    if (message) setAnnounce(message);
  };

  const onToggleTopping = (id: string) => {
    const next = toggleTopping(stack, id);
    if (next.toppings.length === stack.toppings.length) {
      setAnnounce(`You can pick up to ${MAX_TOPPINGS} toppings. Remove one to swap.`);
      return;
    }
    update(next);
  };

  const onToggleSauce = (id: string) => {
    const next = toggleSauce(stack, id);
    if (next.sauces.length === stack.sauces.length) {
      setAnnounce(`You can pick up to ${MAX_SAUCES} sauces.`);
      return;
    }
    update(next);
  };

  const reset = () => {
    setStack(freshStack());
    setStep(0);
    setAnnounce('Stack reset to the classic.');
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopyState('copied');
      setAnnounce('Summary copied to your clipboard.');
    } catch {
      setCopyState('failed');
      setAnnounce('Could not copy automatically. The summary is shown below to copy by hand.');
    }
  };

  const topFull = stack.toppings.length >= MAX_TOPPINGS;
  const sauceFull = stack.sauces.length >= MAX_SAUCES;
  const current = STEPS[step];

  const panel = (() => {
    switch (current.id) {
      case 'base':
        return (
          <fieldset>
            <legend className="sr-only">Choose your batter</legend>
            <StepHeading n={1} title="Pick your batter" hint="Every stack starts here." />
            <div className="grid gap-3 sm:grid-cols-2">
              {bases.map((base) => (
                <label key={base.id} className="ss-choice">
                  <input
                    type="radio"
                    name="base"
                    value={base.id}
                    checked={stack.base === base.id}
                    onChange={() => update({ ...stack, base: base.id })}
                  />
                  <span className="ss-choice-face">
                    <span
                      className="h-10 w-10 shrink-0 rounded-full border-[3px] border-ink"
                      style={{ background: base.colour }}
                      aria-hidden
                    />
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2 font-bold">
                        {base.name}
                        {base.note ? <span className="rounded-full bg-primary px-2 text-xs">{base.note}</span> : null}
                      </span>
                      <span className="block text-sm text-ink-soft">{base.blurb}</span>
                    </span>
                    <span className="shrink-0 text-sm font-bold">{plus(base.surcharge)}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        );
      case 'height': {
        const h = clampHeight(stack.height);
        return (
          <div role="group" aria-labelledby="ss-height-heading">
            <div id="ss-height-heading">
              <StepHeading
                n={2}
                title="How tall?"
                hint={`${stackPricing.minHeight} to ${stackPricing.maxHeight} pancakes. Each one past ${stackPricing.minHeight} is ${plus(stackPricing.extraPancake)}.`}
              />
            </div>
            <div className="flex items-center justify-center gap-4 sm:justify-start">
              <button
                type="button"
                className="ss-btn ss-btn-paper h-16 w-16 p-0 text-3xl"
                onClick={() => h > stackPricing.minHeight && update({ ...stack, height: h - 1 })}
                aria-disabled={h <= stackPricing.minHeight}
                aria-label="One pancake fewer"
              >
                <span aria-hidden>−</span>
              </button>
              <p className="ss-card grid min-w-[9rem] place-items-center px-6 py-3 text-center">
                <output aria-live="polite" className="font-serif text-5xl font-bold leading-none">
                  {h}
                </output>
                <span className="text-sm font-bold">pancakes high</span>
              </p>
              <button
                type="button"
                className="ss-btn h-16 w-16 p-0 text-3xl"
                onClick={() => h < stackPricing.maxHeight && update({ ...stack, height: h + 1 })}
                aria-disabled={h >= stackPricing.maxHeight}
                aria-label="One pancake more"
              >
                <span aria-hidden>+</span>
              </button>
            </div>
            <p className="mt-4 text-center font-semibold sm:text-left">
              {h === stackPricing.maxHeight ? 'Maximum height! Any taller and it falls over.' : 'Tap + to stack it higher.'}
            </p>
          </div>
        );
      }
      case 'toppings':
        return (
          <fieldset>
            <legend className="sr-only">Choose up to {MAX_TOPPINGS} toppings</legend>
            <StepHeading
              n={3}
              title="Pile on the toppings"
              hint={
                <>
                  Up to {MAX_TOPPINGS}.{' '}
                  <strong className="text-ink">
                    {stack.toppings.length} of {MAX_TOPPINGS} picked
                  </strong>
                  {topFull ? ': remove one to swap.' : '.'}
                </>
              }
            />
            <div className="grid gap-3 sm:grid-cols-2">
              {toppings.map((t) => {
                const checked = stack.toppings.includes(t.id);
                return (
                  <label key={t.id} className="ss-choice" style={{ ['--ss-on' as string]: 'var(--mint)' }}>
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={!checked && topFull}
                      onChange={() => onToggleTopping(t.id)}
                    />
                    <span className="ss-choice-face">
                      <span className="ss-tick" aria-hidden>
                        {checked ? <Icon icon={Check} /> : ''}
                      </span>
                      <ToppingSwatch kind={t.kind} className="h-9 w-12 shrink-0" />
                      <span className="flex-1 font-bold">
                        {t.name}
                        {t.isNew ? <span className="ml-2 rounded-full bg-primary px-2 text-xs">NEW!</span> : null}
                      </span>
                      <span className="text-sm font-bold">{plus(t.price)}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        );
      case 'sauces':
        return (
          <fieldset>
            <legend className="sr-only">Choose up to {MAX_SAUCES} sauces</legend>
            <StepHeading
              n={4}
              title="Sauce it up"
              hint={`Up to ${MAX_SAUCES}. Your first sauce is included, a second is ${plus(extraSauce)}.`}
            />
            <div className="grid gap-3 sm:grid-cols-2">
              {sauces.map((s) => {
                const index = stack.sauces.indexOf(s.id);
                const checked = index !== -1;
                const price =
                  checked ? (index === 0 ? 'included' : plus(extraSauce)) : stack.sauces.length === 0 ? 'included' : plus(extraSauce);
                return (
                  <label key={s.id} className="ss-choice" style={{ ['--ss-on' as string]: 'var(--lilac)' }}>
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={!checked && sauceFull}
                      onChange={() => onToggleSauce(s.id)}
                    />
                    <span className="ss-choice-face">
                      <span className="ss-tick" aria-hidden>
                        {checked ? <Icon icon={Check} /> : ''}
                      </span>
                      <span className="h-7 w-7 shrink-0 rounded-full border-[3px] border-ink" style={{ background: s.colour }} aria-hidden />
                      <span className="flex-1 font-bold">{s.name}</span>
                      <span className="text-sm font-bold">{price}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        );
      case 'side':
        return (
          <fieldset>
            <legend className="sr-only">Choose a side</legend>
            <StepHeading n={5} title="Anything on the side?" hint="Totally optional." />
            <div className="grid gap-3 sm:grid-cols-2">
              {sides.map((s) => (
                <label key={s.id} className="ss-choice" style={{ ['--ss-on' as string]: 'var(--primary-soft)' }}>
                  <input
                    type="radio"
                    name="side"
                    value={s.id}
                    checked={stack.side === s.id}
                    onChange={() => update({ ...stack, side: s.id })}
                  />
                  <span className="ss-choice-face">
                    <span className="ss-tick ss-tick-round" aria-hidden>
                      {stack.side === s.id ? '●' : ''}
                    </span>
                    <SideSwatch kind={s.kind} className="h-9 w-12 shrink-0" />
                    <span className="flex-1 font-bold">{s.name}</span>
                    <span className="text-sm font-bold">{s.price ? plus(s.price) : '–'}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        );
      case 'review':
        return (
          <div>
            <p className="ss-eyebrow text-primary-deep">All stacked</p>
            <h2 tabIndex={-1} className="mt-1 text-3xl sm:text-4xl">
              Looking delicious.
            </h2>
            <p className="mt-2 text-ink-soft">Share it with your table, or keep tweaking: tap any step above.</p>
            <pre className="mt-5 whitespace-pre-wrap rounded-2xl border-[3px] border-dashed border-ink bg-[rgb(var(--secondary-soft))] p-4 font-sans text-[0.95rem] font-semibold leading-relaxed">
              {summary}
            </pre>
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" className="ss-btn ss-btn-lilac" onClick={copy}>
                {copyState === 'copied' ? 'Copied!' : 'Copy summary'}
              </button>
              <button type="button" className="ss-btn ss-btn-coral" onClick={() => setOrdered(true)}>
                Add to my table order
              </button>
            </div>
            {copyState === 'failed' ? (
              <p className="mt-3 text-sm font-semibold">Your browser blocked copying. Select the summary above and copy it by hand.</p>
            ) : null}
            <AnimatePresence>
              {ordered ? (
                <motion.div
                  key="ordered"
                  initial={reduced ? false : { opacity: 0, scale: 0.9, rotate: -2 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0 }}
                  role="status"
                  className="ss-card mt-5 bg-[rgb(var(--mint-soft))] p-5"
                >
                  <p className="font-serif text-2xl font-semibold">Nice choice! (This bit is a demo.)</p>
                  <p className="mt-2">
                    Nothing has been ordered or charged. At {site.shortName} you order at the counter: show the team this
                    summary, or copy it to your phone, and tell them your table number.
                  </p>
                  <Link href={`${route('/visit')}#book`} className="mt-3 inline-block font-bold text-primary-deep underline decoration-2 underline-offset-4">
                    No table yet? Book one
                  </Link>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
    }
  })();

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
      {/* Preview + receipt */}
      <div className="contents lg:sticky lg:top-24 lg:block lg:self-start">
        <div className="ss-tile ss-bg-sky relative order-1 h-auto">
          <Sticker tone="coral" rotate={6} className="absolute right-4 top-4 z-10">
            Live preview
          </Sticker>
          <PancakePreview stack={stack} className="mx-auto block h-auto w-full max-w-[26rem]" />
        </div>

        <section aria-labelledby="ss-receipt" className="ss-card order-3 scroll-mt-28 p-5 lg:mt-5" id="ss-receipt-card">
          <h2 id="ss-receipt" className="text-2xl">
            Your stack
          </h2>
          <ul className="mt-3 space-y-1.5">
            {lines.map((line, i) => (
              <li key={`${line.label}-${i}`} className="flex justify-between gap-3 border-b-2 border-dotted border-ink/25 pb-1.5">
                <span>{line.label}</span>
                <span className="shrink-0 font-bold">{line.note ?? money(line.cents)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-baseline justify-between">
            <span className="font-serif text-xl font-semibold">Total</span>
            <span className="font-serif text-3xl font-bold" aria-live="polite" aria-atomic="true">
              <span className="sr-only">Total </span>
              {money(total)}
            </span>
          </p>
          <button type="button" onClick={reset} className="ss-btn ss-btn-paper ss-btn-sm mt-4">
            <span aria-hidden>↺</span> Reset stack
          </button>
        </section>
      </div>

      {/* Steps (between the preview and the receipt on small screens) */}
      <div className="order-2 lg:order-none">
        <nav aria-label="Builder steps">
          <ol className="flex flex-wrap gap-2">
            {STEPS.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => setStep(i)}
                  aria-current={i === step ? 'step' : undefined}
                  className={cx('ss-pill', i === step && 'bg-secondary')}
                  style={i === step ? { transform: 'translate(2px, 2px)', boxShadow: '1px 1px 0 rgb(var(--ink))' } : undefined}
                >
                  <span
                    className={cx(
                      'grid h-6 w-6 place-items-center rounded-full border-2 border-ink text-xs',
                      i < step ? 'bg-ink text-secondary' : 'bg-paper',
                    )}
                    aria-hidden
                  >
                    {i < step ? '✓' : i + 1}
                  </span>
                  {s.label}
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <div ref={panelRef} className="ss-card mt-5 p-5 sm:p-7 [&_h2]:outline-none">
          <motion.div
            key={current.id}
            initial={reduced || firstRender.current ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
          >
            {panel}
          </motion.div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t-[3px] border-dashed border-ink/30 pt-5">
            <button type="button" className="ss-btn ss-btn-paper" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
              ← Back
            </button>
            {step < STEPS.length - 1 ? (
              <button type="button" className="ss-btn" onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}>
                {step === STEPS.length - 2 ? 'Finish my stack' : 'Next'} →
              </button>
            ) : (
              <button type="button" className="ss-btn ss-btn-paper" onClick={reset}>
                Start over
              </button>
            )}
          </div>
        </div>

        <p className="sr-only" aria-live="polite" role="status">
          {announce}
        </p>
      </div>

      {/* Floating total for small screens: bottom-right, clear of the gallery pill. */}
      <a
        href="#ss-receipt-card"
        className="ss-btn ss-btn-ink fixed bottom-4 right-4 z-40 lg:hidden"
        aria-label={`Total ${money(total)}. Jump to your stack summary.`}
      >
        {money(total)}
      </a>
    </div>
  );
}
