'use client';

import { hours } from '@/templates/ember/data/hours';
import { site } from '@/templates/ember/data/site';
import { formatRange, zonedNow } from '@/templates/ember/lib/hours';
import { useNow } from '@/templates/ember/lib/hooks';
import { cx } from '@/templates/ember/lib/format';

/**
 * The week's hours. After mount, today's row (in the roastery's timezone) is
 * highlighted; before that the table renders identically on server and client.
 */
export function HoursTable() {
  const now = useNow(60_000);
  const today = now ? zonedNow(now, site.timeZone).day : -1;

  return (
    <table className="w-full">
      <caption className="sr-only">Opening hours, {site.address.suburb} time</caption>
      <thead className="sr-only">
        <tr>
          <th scope="col">Day</th>
          <th scope="col">Hours</th>
        </tr>
      </thead>
      <tbody>
        {hours.map((h, i) => (
          <tr
            key={h.day}
            aria-current={i === today ? 'date' : undefined}
            className={cx('border-b border-ink/10', i === today && 'bg-primary-soft')}
          >
            <th scope="row" className="py-3.5 pl-3 text-left font-normal">
              <span className={cx('font-serif text-2xl uppercase sm:text-3xl', i === today ? 'text-primary' : 'text-ink')}>{h.day}</span>
              {i === today ? <span className="em-mono ml-3 text-[0.7rem] uppercase tracking-[0.12em] text-primary">Today</span> : null}
              {h.note ? <span className="mt-0.5 block text-[0.82rem] text-ink-soft">{h.note}</span> : null}
            </th>
            <td className="em-mono py-3.5 pr-3 text-right align-top text-base text-ink sm:text-lg">
              <span className="inline-block pt-1.5">{formatRange(h)}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
