'use client';

import { hours } from '@/templates/ember/data/hours';
import { site } from '@/templates/ember/data/site';
import { openStatus, zonedNow } from '@/templates/ember/lib/hours';
import { useNow } from '@/templates/ember/lib/hooks';
import { cx } from '@/templates/ember/lib/format';

/** The live status, worked out from the opening hours in the roastery's timezone. */
export function useOpenStatus() {
  const now = useNow(30_000);
  if (!now) return null;
  return openStatus(hours, zonedNow(now, site.timeZone));
}

/**
 * "Open now · until 1am" with a live dot. Renders a neutral placeholder of the
 * same size until mounted, since the server can't know the visitor's "now".
 */
export function OpenStatus({ className, size = 'sm' }: { className?: string; size?: 'sm' | 'lg' }) {
  const status = useOpenStatus();
  const tone = !status ? 'idle' : status.open ? (status.closingSoon ? 'soon' : 'open') : 'closed';

  return (
    <span
      className={cx(
        'em-mono inline-flex items-center gap-2.5 whitespace-nowrap uppercase',
        size === 'lg' ? 'text-sm tracking-[0.12em]' : 'text-[0.72rem] tracking-[0.12em]',
        className,
      )}
    >
      <span
        aria-hidden
        className={cx(
          'inline-block h-2 w-2 shrink-0 rounded-full',
          tone === 'open' && 'em-pulse bg-[#5BD08A] text-[#5BD08A]',
          tone === 'soon' && 'em-pulse bg-primary text-primary',
          tone === 'closed' && 'bg-ink-soft',
          tone === 'idle' && 'bg-ink-soft/50',
        )}
      />
      <span className={cx(tone === 'soon' ? 'text-primary' : 'text-ink')}>
        {status ? status.label : 'Checking hours…'}
      </span>
    </span>
  );
}
