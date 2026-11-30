'use client';

import { weekHours } from '@/templates/sunny-side/data/hours';
import { cx, formatTime } from '@/templates/sunny-side/lib/format';
import { useCafeNow } from '@/templates/sunny-side/lib/useCafeNow';

/** The full week. Today's row is highlighted once the cafe clock is known (after mount). */
export function HoursTable() {
  const now = useCafeNow();
  return (
    <table className="w-full border-separate border-spacing-y-1.5 text-left">
      <caption className="sr-only">Opening hours, cafe time</caption>
      <thead className="sr-only">
        <tr>
          <th scope="col">Day</th>
          <th scope="col">Hours</th>
        </tr>
      </thead>
      <tbody>
        {weekHours.map((d, i) => {
          const today = now?.weekday === i;
          return (
            <tr key={d.day} className={cx(today && 'bg-secondary')} aria-current={today ? 'date' : undefined}>
              <th
                scope="row"
                className={cx('rounded-l-xl py-1.5 pl-3 font-bold', today && 'border-y-[3px] border-l-[3px] border-ink')}
              >
                {d.day}
                {today ? <span className="ml-2 rounded-full bg-ink px-2 py-0.5 text-xs text-secondary">Today</span> : null}
              </th>
              <td
                className={cx(
                  'rounded-r-xl py-1.5 pr-3 text-right',
                  today && 'border-y-[3px] border-r-[3px] border-ink font-bold',
                  !d.open && 'font-bold text-primary-deep',
                  today && !d.open && 'text-ink',
                )}
              >
                {d.open && d.close ? `${formatTime(d.open)} – ${formatTime(d.close)}` : 'Closed'}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
