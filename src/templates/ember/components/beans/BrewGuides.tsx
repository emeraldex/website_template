'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { guides, totalSeconds, type BrewGuide } from '@/templates/ember/data/guides';
import { getBean } from '@/templates/ember/data/beans';
import { PauseIcon, PlayIcon, ResetIcon, SkipIcon } from '@/templates/ember/components/icons';
import { cx, formatDuration } from '@/templates/ember/lib/format';
import { stepStart, timerPosition } from '@/templates/ember/lib/timer';

function useBrewTimer(guide: BrewGuide) {
  const total = totalSeconds(guide);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const anchor = useRef<{ startedAt: number; base: number } | null>(null);

  useEffect(() => {
    if (!running) return;
    anchor.current = { startedAt: performance.now(), base: elapsed };
    const id = window.setInterval(() => {
      const a = anchor.current;
      if (!a) return;
      const next = a.base + (performance.now() - a.startedAt) / 1000;
      if (next >= total) {
        setElapsed(total);
        setRunning(false);
      } else {
        setElapsed(next);
      }
    }, 200);
    return () => window.clearInterval(id);
    // `elapsed` is read once as the base when the timer (re)starts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, total]);

  const start = () => {
    if (elapsed >= total) setElapsed(0);
    setRunning(true);
  };
  const pause = () => setRunning(false);
  const reset = () => {
    setRunning(false);
    setElapsed(0);
  };
  const jumpTo = (seconds: number) => {
    const clamped = Math.min(total, Math.max(0, seconds));
    setElapsed(clamped);
    if (anchor.current) anchor.current = { startedAt: performance.now(), base: clamped };
    if (clamped >= total) setRunning(false);
  };

  return { elapsed, running, total, start, pause, reset, jumpTo };
}

function Timer({ guide }: { guide: BrewGuide }) {
  const { elapsed, running, total, start, pause, reset, jumpTo } = useBrewTimer(guide);
  const whole = Math.floor(elapsed);
  const pos = timerPosition(guide.steps, whole);
  const [announcement, setAnnouncement] = useState('');
  const lastIndex = useRef(0);

  // Tell screen readers when the step changes (not every second).
  useEffect(() => {
    if (pos.index === lastIndex.current) return;
    lastIndex.current = pos.index;
    if (pos.done) {
      setAnnouncement('Brew complete. Enjoy.');
    } else {
      const step = guide.steps[pos.index];
      setAnnouncement(
        `Step ${pos.index + 1} of ${guide.steps.length}: ${step.title}. ${step.detail}${step.target ? ` Target ${step.target}.` : ''}`,
      );
    }
  }, [pos.index, pos.done, guide.steps]);

  const started = elapsed > 0;
  const current = pos.done ? null : guide.steps[pos.index];

  return (
    <div className="border border-ink/15 bg-canvas-deep p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="em-label">{pos.done ? 'Done' : started ? `Step ${pos.index + 1} of ${guide.steps.length}` : 'Ready'}</p>
          <p className="mt-2 font-serif text-4xl uppercase leading-none sm:text-5xl">
            {pos.done ? 'Enjoy your cup' : current!.title}
          </p>
          {current?.target ? (
            <p className="em-mono mt-2 text-sm text-primary">Pour to {current.target}</p>
          ) : null}
        </div>
        <div className="text-right">
          <p role="timer" aria-label="Time left in this step" className="em-mono text-5xl font-medium tabular-nums text-ink sm:text-6xl">
            {pos.done ? '0:00' : formatDuration(Math.ceil(pos.stepRemaining - (elapsed - whole)))}
          </p>
          <p className="em-mono mt-1 text-[0.75rem] uppercase tracking-[0.1em] text-ink-soft">
            {formatDuration(whole)} / {formatDuration(total)} total
          </p>
        </div>
      </div>

      {/* Segmented progress: one bar per step, filling as the step runs. */}
      <div className="mt-6 flex gap-1" aria-hidden>
        {guide.steps.map((step, i) => {
          const begin = stepStart(guide.steps, i);
          const fill = Math.min(1, Math.max(0, (elapsed - begin) / step.seconds));
          return (
            <div key={step.title} className="h-2 overflow-hidden rounded-[1px] bg-ink/15" style={{ flexGrow: step.seconds }}>
              <div className="h-full bg-primary" style={{ width: `${fill * 100}%` }} />
            </div>
          );
        })}
      </div>

      <p className="mt-5 min-h-[3rem] text-ink-soft">{current ? current.detail : 'Give it a swirl, pour, and taste. Adjust the grind next time if it was sour (finer) or bitter (coarser).'}</p>

      <div className="mt-5 flex flex-wrap gap-3">
        {running ? (
          <button type="button" onClick={pause} className="em-btn em-btn-primary min-w-[8.5rem]">
            <PauseIcon className="h-4 w-4" /> Pause
          </button>
        ) : (
          <button type="button" onClick={start} className="em-btn em-btn-primary min-w-[8.5rem]">
            <PlayIcon className="h-4 w-4" /> {pos.done ? 'Again' : started ? 'Resume' : 'Start'}
          </button>
        )}
        <button
          type="button"
          onClick={() => jumpTo(stepStart(guide.steps, pos.index + 1))}
          disabled={pos.done}
          className="em-btn em-btn-ghost"
        >
          <SkipIcon className="h-4 w-4" /> Next step
        </button>
        <button type="button" onClick={reset} disabled={!started} className="em-btn em-btn-ghost">
          <ResetIcon className="h-4 w-4" /> Reset
        </button>
      </div>

      <p className="sr-only" aria-live="assertive" aria-atomic="true">
        {announcement}
      </p>

      <ol className="mt-7 space-y-px">
        {guide.steps.map((step, i) => {
          const state = pos.done || i < pos.index ? 'done' : i === pos.index && started ? 'now' : 'next';
          return (
            <li
              key={step.title}
              aria-current={state === 'now' ? 'step' : undefined}
              className={cx(
                'flex items-baseline gap-4 border-l-2 py-2 pl-4',
                state === 'now' ? 'border-primary bg-primary-soft' : state === 'done' ? 'border-secondary/60' : 'border-ink/15',
              )}
            >
              <span className={cx('em-mono w-6 shrink-0 text-sm', state === 'now' ? 'text-primary' : 'text-ink-soft')}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0 flex-1">
                <span className={cx('block font-medium', state === 'done' ? 'text-ink-soft line-through decoration-ink-soft/60' : 'text-ink')}>
                  {step.title}
                  {step.target ? <span className="em-mono ml-2 text-[0.8rem] font-normal text-secondary">→ {step.target}</span> : null}
                </span>
              </span>
              <span className="em-mono shrink-0 pr-3 text-[0.8rem] text-ink-soft">{formatDuration(step.seconds)}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Tabs for each brew method; each panel has the recipe and a step timer. */
export function BrewGuides() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Deep link: /beans?guide=aeropress#brew opens that tab.
  useEffect(() => {
    try {
      const id = new URLSearchParams(window.location.search).get('guide');
      const index = guides.findIndex((g) => g.id === id);
      if (index >= 0) setActive(index);
    } catch {
      // Ignore malformed URLs.
    }
  }, []);

  const select = useCallback((index: number, focus = false) => {
    const next = (index + guides.length) % guides.length;
    setActive(next);
    if (focus) tabs.current[next]?.focus();
  }, []);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const keys: Record<string, () => void> = {
      ArrowRight: () => select(active + 1, true),
      ArrowLeft: () => select(active - 1, true),
      Home: () => select(0, true),
      End: () => select(guides.length - 1, true),
    };
    const action = keys[event.key];
    if (action) {
      event.preventDefault();
      action();
    }
  };

  const guide = guides[active];
  const bean = getBean(guide.suggestedBean);

  return (
    <section id="brew" aria-labelledby="em-brew-heading" className="scroll-mt-20 border-t border-ink/10 bg-canvas py-16 sm:py-24">
      <div className="em-shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="em-label">Brew guides</p>
            <h2 id="em-brew-heading" className="mt-3 text-6xl sm:text-7xl lg:text-8xl">
              Brew it <span className="text-primary">right</span>
            </h2>
          </div>
          <div role="tablist" aria-label="Brew method" className="flex flex-wrap gap-2" onKeyDown={onKeyDown}>
            {guides.map((g, i) => (
              <button
                key={g.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                id={`em-tab-${g.id}`}
                role="tab"
                type="button"
                aria-selected={i === active}
                aria-controls={`em-panel-${g.id}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => select(i)}
                className={cx(
                  'em-btn min-h-11',
                  i === active ? 'em-btn-primary' : 'em-btn-ghost',
                )}
              >
                {g.name}
              </button>
            ))}
          </div>
        </div>

        <div
          key={guide.id}
          id={`em-panel-${guide.id}`}
          role="tabpanel"
          aria-labelledby={`em-tab-${guide.id}`}
          tabIndex={0}
          className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-5">
            <div className="relative aspect-square overflow-hidden border border-ink/15">
              <Image src={guide.image} alt={guide.imageAlt} fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
            </div>
            <p className="mt-6 text-lg text-ink">{guide.summary}</p>
            <dl className="em-mono mt-6 grid grid-cols-2 gap-px overflow-hidden border border-ink/15 bg-ink/15 text-sm">
              {[
                ['Coffee', guide.dose],
                ['Water', guide.water],
                ['Ratio', guide.ratio],
                ['Temp', guide.temperature],
              ].map(([k, v]) => (
                <div key={k} className="bg-canvas p-4">
                  <dt className="text-[0.72rem] uppercase tracking-[0.12em] text-ink-soft">{k}</dt>
                  <dd className="mt-1 text-xl text-ink">{v}</dd>
                </div>
              ))}
              <div className="col-span-2 bg-canvas p-4">
                <dt className="text-[0.72rem] uppercase tracking-[0.12em] text-ink-soft">Grind</dt>
                <dd className="mt-1 text-ink">{guide.grind}</dd>
              </div>
            </dl>
            {bean ? (
              <p className="mt-5 text-sm text-ink-soft">
                Try it with{' '}
                <Link href={`#bean-${bean.id}`} className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
                  {bean.name}
                </Link>{' '}
                ({bean.origin}).
              </p>
            ) : null}
          </div>
          <div className="lg:col-span-7">
            <Timer guide={guide} />
          </div>
        </div>
      </div>
    </section>
  );
}
