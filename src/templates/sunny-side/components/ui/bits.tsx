import type { ReactNode } from 'react';
import { cx } from '@/templates/sunny-side/lib/format';
import { marqueeWords } from '@/templates/sunny-side/data/content';

/** The sunny-side-up egg mark used as the logo. */
export function EggMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path
        d="M24 4c7 0 9 5 14 7s7 8 5 14 1 11-5 15-12 4-17 2-11-2-14-8-1-11 0-16 4-9 9-11 5-3 8-3Z"
        fill="#FFFFFF"
        stroke="rgb(var(--ink))"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="25" cy="24" r="9" fill="rgb(var(--secondary))" stroke="rgb(var(--ink))" strokeWidth="3" />
      <circle cx="22" cy="21" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * A wavy edge between two colour bands. `fill` is the colour of the band the
 * wave belongs to; put it at the top of that band (or flip it for the bottom).
 */
export function Wave({ fill, flip = false, className }: { fill: string; flip?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 48"
      preserveAspectRatio="none"
      className={cx('ss-wave', flip && 'rotate-180', className)}
      aria-hidden
    >
      <path
        d="M0 24C120 0 240 0 360 24S600 48 720 24 960 0 1080 24s240 24 360 0V48H0Z"
        fill={fill}
      />
      <path
        d="M0 24C120 0 240 0 360 24S600 48 720 24 960 0 1080 24s240 24 360 0"
        fill="none"
        stroke="rgb(var(--ink))"
        strokeWidth="4"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function Sticker({
  children,
  tone = 'yellow',
  className,
  rotate = 0,
}: {
  children: ReactNode;
  tone?: 'yellow' | 'coral' | 'mint' | 'lilac' | 'paper';
  className?: string;
  rotate?: number;
}) {
  return (
    <span
      className={cx('ss-sticker', tone !== 'yellow' && `ss-sticker-${tone}`, className)}
      style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}
    >
      {children}
    </span>
  );
}

/** Scrolling strip of words. Stops (and wraps) under prefers-reduced-motion. */
export function Marquee({ words = marqueeWords, className }: { words?: string[]; className?: string }) {
  const run = (dup: boolean) => (
    <ul className={cx('flex shrink-0 items-center', dup && 'ss-marquee-dup')} aria-hidden={dup || undefined}>
      {words.map((word, i) => (
        <li key={`${word}-${i}`} className="flex items-center gap-5 px-5">
          <span className="font-serif text-2xl font-semibold sm:text-3xl">{word}</span>
          <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden>
            <path
              d="M12 1l2.6 7.1L22 9l-5.8 4.8L18 21l-6-4.2L6 21l1.8-7.2L2 9l7.4-.9Z"
              fill={['rgb(var(--secondary))', 'rgb(var(--primary))', 'rgb(var(--mint))'][i % 3]}
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={cx('ss-marquee', className)}>
      <div className="ss-marquee-track py-3">
        {run(false)}
        {run(true)}
      </div>
    </div>
  );
}

/** Coloured page header with a wavy bottom edge. */
export function PageHero({
  eyebrow,
  title,
  intro,
  tone = 'yellow',
  children,
  art,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: 'yellow' | 'coral' | 'mint' | 'lilac';
  children?: ReactNode;
  art?: ReactNode;
}) {
  const bg = {
    yellow: 'rgb(var(--secondary))',
    coral: 'rgb(var(--primary))',
    mint: 'rgb(var(--mint))',
    lilac: 'rgb(var(--lilac))',
  }[tone];
  return (
    <header className="relative">
      <div style={{ background: bg }} className="border-b-0 pb-10 pt-28 sm:pb-14 sm:pt-32">
        <div className="ss-shell grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <Sticker tone="paper" rotate={-3}>
              {eyebrow}
            </Sticker>
            <h1 className="mt-5 text-[2.6rem] sm:text-6xl">{title}</h1>
            {intro ? <p className="mt-4 max-w-xl text-lg leading-relaxed">{intro}</p> : null}
            {children ? <div className="mt-6">{children}</div> : null}
          </div>
          {art ? <div className="hidden md:block">{art}</div> : null}
        </div>
      </div>
      <div style={{ background: bg }} className="-mt-px">
        <Wave fill="rgb(var(--canvas))" />
      </div>
    </header>
  );
}
