'use client';

import { weekHours } from '@/templates/sunny-side/data/hours';
import { formatTime } from '@/templates/sunny-side/lib/format';
import { describeStatus, hoursOn, openStatus } from '@/templates/sunny-side/lib/time';
import { useCafeNow } from '@/templates/sunny-side/lib/useCafeNow';
import { cx } from '@/templates/sunny-side/lib/format';

/**
 * Live "open now" status from the opening hours, in the cafe's time zone.
 * Renders a neutral placeholder on the server and swaps in the real status
 * after mount, so there is never a hydration mismatch.
 */
export function OpenStatus({ size = 'md', className }: { size?: 'md' | 'lg'; className?: string }) {
  const now = useCafeNow();

  if (!now) {
    return (
      <div className={className}>
        <p className="flex items-center gap-3">
          <span className="h-4 w-4 shrink-0 rounded-full border-[3px] border-ink bg-paper" aria-hidden />
          <span className={cx('font-serif font-semibold', size === 'lg' ? 'text-3xl' : 'text-2xl')}>
            Checking the clock…
          </span>
        </p>
        <p className="mt-1 pl-7 font-semibold">Opening hours below</p>
      </div>
    );
  }

  const status = openStatus(now, weekHours);
  const { headline, detail, closingSoon } = describeStatus(status);
  const today = hoursOn(now.weekday, weekHours);
  const dot = status.open ? (closingSoon ? 'bg-secondary' : 'bg-[rgb(var(--mint-deep))]') : 'bg-primary';

  return (
    <div className={className}>
      <p className="flex items-center gap-3">
        <span
          className={cx(
            'h-4 w-4 shrink-0 rounded-full border-[3px] border-ink',
            dot,
            status.open && 'ss-pulse-dot text-ink',
          )}
          aria-hidden
        />
        <span className={cx('font-serif font-semibold', size === 'lg' ? 'text-3xl sm:text-4xl' : 'text-2xl')}>
          {headline}
        </span>
      </p>
      <p className="mt-1 pl-7 text-lg font-bold">{detail}</p>
      <p className="mt-1 pl-7 text-sm font-semibold">
        Today: {today ? `${formatTime(today.open)} – ${formatTime(today.close)}` : 'closed'}
        <span className="sr-only"> (cafe time)</span>
      </p>
    </div>
  );
}
