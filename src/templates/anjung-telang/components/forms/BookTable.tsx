'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { ErrorText, focusFirstError, nobody, PersonFields } from '@/templates/anjung-telang/components/forms/Fields';
import { RequestReady } from '@/templates/anjung-telang/components/forms/RequestReady';
import { FloorPlan } from '@/templates/anjung-telang/components/plan/FloorPlan';
import { book, form } from '@/templates/anjung-telang/data/copy';
import { bookingRules, week } from '@/templates/anjung-telang/data/hours';
import { fits, roomById, rooms, tables } from '@/templates/anjung-telang/data/rooms';
import { route } from '@/templates/anjung-telang/data/site';
import { calendarFile, checkTable, openDays, reference, slotsFor, tableMessage, type Errors, type TableRequest } from '@/templates/anjung-telang/lib/booking';
import { cx } from '@/templates/anjung-telang/lib/format';
import { record } from '@/templates/anjung-telang/lib/goals';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';
import { clock, longDate, shortMonth, toMinutes, weekdayOf } from '@/templates/anjung-telang/lib/time';
import { useCafeNow } from '@/templates/anjung-telang/lib/useCafeNow';

const blank: TableRequest = { ...nobody, date: '', time: '', party: 2, table: '' };

export function BookTable({ lang }: { lang: Lang }) {
  const now = useCafeNow();
  const [request, setRequest] = useState<TableRequest>(blank);
  const [errors, setErrors] = useState<Errors<TableRequest>>({});
  const [done, setDone] = useState<{ ref: string; message: string; calendar: string } | null>(null);
  const root = useRef<HTMLFormElement>(null);

  const change = (next: Partial<TableRequest>) => {
    setRequest((current) => {
      const merged = { ...current, ...next };
      // Keep the choices honest: drop a table the party has outgrown and a time the new day lacks.
      const table = tables.find((t) => t.id === merged.table);
      if (table && !fits(table, merged.party)) merged.table = '';
      if (merged.time && merged.date && !slotsFor(merged.date, now).includes(merged.time)) merged.time = '';
      return merged;
    });
    setErrors((current) => {
      const left = { ...current };
      for (const key of Object.keys(next) as (keyof TableRequest)[]) delete left[key];
      return left;
    });
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const found = checkTable(request);
    setErrors(found);
    if (Object.keys(found).length) {
      focusFirstError(root.current);
      return;
    }
    const ref = reference(JSON.stringify(request));
    record('table');
    setDone({ ref, message: tableMessage(request, ref, lang), calendar: calendarFile(request, ref, lang) });
  };

  if (done) {
    return (
      <div className="at-shell pb-24">
        <RequestReady
          lang={lang}
          reference={done.ref}
          message={done.message}
          calendar={done.calendar}
          onReset={() => {
            setDone(null);
            setRequest(blank);
          }}
        />
      </div>
    );
  }

  const days = now ? openDays(now) : [];
  const slots = request.date ? slotsFor(request.date, now) : [];
  const picked = tables.find((t) => t.id === request.table);
  const bad = Object.keys(errors).length > 0;

  return (
    <form ref={root} noValidate onSubmit={submit}>
      <div className="at-shell grid gap-x-16 gap-y-12 pb-16 lg:grid-cols-[5fr_7fr]">
        <fieldset className="min-w-0">
          <legend className="at-h2">{book.when[lang]}</legend>

          <div className="mt-7 flex flex-wrap items-center gap-5" role="group" aria-label={book.party[lang]}>
            <span className="font-semibold">{book.party[lang]}</span>
            <span className="flex items-center">
              <button type="button" className="at-chip !px-0 text-2xl" aria-label={book.fewer[lang]} disabled={request.party <= bookingRules.minParty} onClick={() => change({ party: request.party - 1 })}>
                −
              </button>
              <output className="w-14 text-center font-serif text-[1.7rem] font-bold tabular-nums" aria-live="polite">
                {request.party}
              </output>
              <button type="button" className="at-chip !px-0 text-2xl" aria-label={book.more[lang]} disabled={request.party >= bookingRules.maxParty} onClick={() => change({ party: request.party + 1 })}>
                +
              </button>
            </span>
          </div>
          <p className="mt-2 text-[0.98rem]">
            <Link href={route('/gatherings', lang)} className="at-link">
              {book.bigger[lang]}
            </Link>
          </p>

          <div className="mt-8" role="radiogroup" aria-label={book.day[lang]}>
            <p className="mb-2.5 font-semibold">
              {book.day[lang]}
              {request.date ? <span className="font-normal">: {longDate(request.date, lang, week)}</span> : null}
            </p>
            {days.length ? (
              <div className="grid grid-cols-[repeat(auto-fill,minmax(4.3rem,1fr))] gap-2">
                {days.map((iso, i) => (
                  <label key={iso} className="at-chip !px-1">
                    <input type="radio" name="at-date" className="sr-only" value={iso} checked={request.date === iso} onChange={() => change({ date: iso })} aria-label={longDate(iso, lang, week)} data-error-focus={errors.date && i === 0 ? '' : undefined} />
                    <span className="text-[0.9rem]" aria-hidden>
                      {week[weekdayOf(iso)].short[lang]}
                    </span>
                    <span className="font-serif text-[1.25rem] font-bold" aria-hidden>
                      {Number(iso.slice(8))}
                    </span>
                    <span className="text-[0.85rem] font-normal" aria-hidden>
                      {shortMonth(iso, lang)}
                    </span>
                  </label>
                ))}
              </div>
            ) : (
              <p className="min-h-[14rem] text-ink-soft">{book.loading[lang]}</p>
            )}
            <ErrorText id="at-date-error" error={errors.date} lang={lang} />
          </div>

          <div className="mt-8" role="radiogroup" aria-label={book.time[lang]}>
            <p className="mb-2.5 font-semibold">{book.time[lang]}</p>
            {slots.length ? (
              <div className="grid grid-cols-[repeat(auto-fill,minmax(6rem,1fr))] gap-2">
                {slots.map((slot, i) => (
                  <label key={slot} className="at-chip !px-1 text-[0.95rem] tabular-nums">
                    <input type="radio" name="at-time" className="sr-only" value={slot} checked={request.time === slot} onChange={() => change({ time: slot })} data-error-focus={errors.time && i === 0 ? '' : undefined} />
                    {clock(toMinutes(slot), lang)}
                  </label>
                ))}
              </div>
            ) : (
              <p className="text-ink-soft">{book.pickDay[lang]}</p>
            )}
            <ErrorText id="at-time-error" error={errors.time} lang={lang} />
          </div>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className="at-h2">{book.where[lang]}</legend>
          <p className="mt-3">{book.whereHelp[lang]}</p>
          <div className="mt-5 bg-canvas-deep p-2 sm:p-6">
            <FloorPlan party={request.party} table={request.table} room={picked?.room ?? null} onTable={(id) => change({ table: id })} />
          </div>
          <div className="mt-5 flex flex-wrap gap-x-7 gap-y-5" role="radiogroup" aria-label={book.where[lang]}>
            {rooms
              .filter((r) => tables.some((t) => t.room === r.id))
              .map((r) => (
                <div key={r.id}>
                  <p className="mb-2 font-semibold">{r.name}</p>
                  <div className="flex flex-wrap gap-2">
                    {tables
                      .filter((t) => t.room === r.id)
                      .map((t) => (
                        <label key={t.id} className="at-chip !px-3">
                          <input
                            type="radio"
                            name="at-table"
                            className="sr-only"
                            value={t.id}
                            checked={request.table === t.id}
                            disabled={!fits(t, request.party)}
                            onChange={() => change({ table: t.id })}
                            aria-label={`${r.name} ${t.id}, ${t.seats} ${book.seats[lang]}`}
                          />
                          <span aria-hidden>{t.id}</span>
                          <span aria-hidden className="text-[0.85rem] font-normal">
                            {t.seats} {book.seats[lang]}
                          </span>
                        </label>
                      ))}
                  </div>
                </div>
              ))}
          </div>
          <p className="at-rule mt-7 border-t pt-5" aria-live="polite" tabIndex={errors.table ? -1 : undefined} data-error-focus={errors.table ? '' : undefined}>
            <span className="font-semibold">{book.chosen[lang]}: </span>
            {picked ? `${roomById(picked.room).name}, ${picked.id}. ${roomById(picked.room).about[lang]}` : book.none[lang]}
          </p>
          <ErrorText id="at-table-error" error={errors.table} lang={lang} />
        </fieldset>
      </div>

      <div className="bg-canvas-deep">
        <fieldset className="at-shell grid gap-x-16 gap-y-8 py-14 lg:grid-cols-[5fr_7fr] lg:py-20">
          <legend className="sr-only">{book.who[lang]}</legend>
          <h2 className="at-h2" aria-hidden>
            {book.who[lang]}
          </h2>
          <div className="grid gap-7">
            <PersonFields prefix="at-book" value={request} errors={errors} onChange={change} lang={lang} />
            <div>
              <button type="submit" className="at-btn">
                {book.submit[lang]}
              </button>
              <p role="alert" className={cx('mt-3 font-semibold text-[#A62B1F]', !bad && 'hidden')}>
                {bad ? form.fix[lang] : ''}
              </p>
            </div>
          </div>
        </fieldset>
      </div>
    </form>
  );
}
