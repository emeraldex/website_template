'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { home } from '@/templates/tiga-tangkai/data/copy';
import { buyLine, monthNames, monthNow, phaseAt, phaseNames, runs, type Phase } from '@/templates/tiga-tangkai/data/calendar';
import { crops } from '@/templates/tiga-tangkai/data/crops';
import { route } from '@/templates/tiga-tangkai/data/site';
import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';

/** A year on the estates. It opens on the month it is now in Malaysia. */
export function Calendar({ lang }: { lang: Lang }) {
  const [month, setMonth] = useState(0);
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const today = monthNow();
    setNow(today);
    setMonth(today);
  }, []);
  const names = monthNames[lang];

  return (
    <div className="[--names:6.5rem]">
      <fieldset>
        <legend className="sr-only">{home.calendarMonth[lang]}</legend>
        <div className="tt-year sm:ml-[var(--names)]">
          {names.map((name, i) => (
            <label key={name} className="tt-month">
              <input type="radio" name="tt-month" checked={month === i} onChange={() => setMonth(i)} aria-label={name} />
              <span aria-hidden className="hidden sm:block">
                {name.slice(0, 3)}
              </span>
              <span aria-hidden className="sm:hidden">
                {name.slice(0, 1)}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="relative mt-3" style={{ '--m': month } as React.CSSProperties} aria-hidden>
        <div className="absolute inset-0 sm:left-[var(--names)]">
          <div className="tt-now" />
        </div>
        <div className="space-y-2">
          {crops.map((crop) => (
            <div key={crop.id} data-crop={crop.id} className="sm:grid sm:grid-cols-[var(--names)_1fr] sm:items-center">
              <span className="block pb-1 pt-1.5 text-[0.95rem] font-bold sm:py-0" style={{ color: 'var(--g)' }}>
                {crop.name[lang]}
              </span>
              <div className="tt-year">
                {runs(crop.id).map((run) => (
                  <span key={run.from} className="tt-phase" data-phase={run.phase} style={{ gridColumn: `span ${run.months}` }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-2 text-[0.95rem]" aria-hidden>
        {(['p', 'g', 'h', 'r'] as Phase[]).map((phase) => (
          <li key={phase} data-crop="padi" className="flex items-center gap-2.5">
            <span className="tt-phase !h-4 w-9" data-phase={phase} />
            {phaseNames[phase][lang]}
          </li>
        ))}
      </ul>

      <div aria-live="polite" className="mt-10">
        <h3 className="tt-h3">
          {names[month]}
          {now === month ? <span className="font-sans text-[1rem] font-normal tracking-normal text-ink-soft">, {home.thisMonth[lang]}</span> : null}
        </h3>
        <ul className="mt-4 grid gap-x-10 gap-y-6 md:grid-cols-3">
          {crops.map((crop) => (
            <li key={crop.id} data-crop={crop.id}>
              <p className="flex items-baseline gap-2.5 font-bold">
                <span className="tt-dot translate-y-[0.02em]" aria-hidden />
                <span>
                  {crop.name[lang]}: {phaseNames[phaseAt(crop.id, month)][lang].toLowerCase()}
                </span>
              </p>
              <p className="mt-1">{buyLine(crop.id, month, lang)}</p>
              <Link href={route(`/crops/${crop.id}`, lang)} className="tt-link mt-1 inline-block py-1.5">
                {crop.product[lang]}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
