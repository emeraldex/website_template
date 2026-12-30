'use client';

import { hoursNote, week } from '@/templates/anjung-telang/data/hours';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';
import { cx } from '@/templates/anjung-telang/lib/format';
import { weekRows } from '@/templates/anjung-telang/lib/time';
import { useCafeNow } from '@/templates/anjung-telang/lib/useCafeNow';

export function HoursTable({ lang }: { lang: Lang }) {
  const now = useCafeNow();
  return (
    <div>
      <table className="w-full max-w-lg border-collapse text-left">
        <caption className="sr-only">{lang === 'ms' ? 'Waktu buka' : 'Opening hours'}</caption>
        <tbody>
          {weekRows(week, lang).map((row) => {
            const today = now !== null && now.weekday >= row.from && now.weekday <= row.to;
            return (
              <tr key={row.days} className={cx('at-rule border-b', today && 'font-bold')}>
                <th scope="row" className="whitespace-nowrap py-2.5 pr-6 align-top font-[inherit]">
                  {row.days}
                </th>
                <td className="py-2.5 tabular-nums">
                  {row.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="mt-4 max-w-md text-[0.95rem] opacity-80">{hoursNote[lang]}</p>
    </div>
  );
}
