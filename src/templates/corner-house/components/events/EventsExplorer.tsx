'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  isToday,
  startOfMonth,
  startOfWeek,
  subMonths,
} from 'date-fns';
import { seatsLabel, type CafeEvent } from '@/templates/corner-house/data/events';
import { EventCard } from '@/templates/corner-house/components/events/EventCard';
import { ChevronIcon, GridIcon, ListIcon } from '@/templates/corner-house/components/icons';
import { cx, formatPrice, formatTime, parseLocalDate, toISODate } from '@/templates/corner-house/lib/format';
import { route } from '@/templates/corner-house/data/site';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function EventsExplorer({
  events,
  initialMonth,
}: {
  events: CafeEvent[];
  /** ISO date inside the month to open on — passed in so SSR and client agree. */
  initialMonth: string;
}) {
  const [view, setView] = useState<'list' | 'calendar'>('list');
  const [month, setMonth] = useState(() => startOfMonth(parseLocalDate(initialMonth)));
  const [activeDay, setActiveDay] = useState<string | null>(null);

  const byDate = useMemo(() => {
    const map = new Map<string, CafeEvent[]>();
    for (const event of events) {
      map.set(event.date, [...(map.get(event.date) ?? []), event]);
    }
    return map;
  }, [events]);

  const days = useMemo(() => {
    return eachDayOfInterval({
      start: startOfWeek(startOfMonth(month), { weekStartsOn: 1 }),
      end: endOfWeek(endOfMonth(month), { weekStartsOn: 1 }),
    });
  }, [month]);

  const dayEvents = activeDay ? byDate.get(activeDay) ?? [] : [];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="label text-secondary-deep">
          {events.length} {events.length === 1 ? 'gathering' : 'gatherings'} on the horizon
        </p>

        <div className="flex items-center gap-1 rounded-full border border-secondary/35 bg-paper p-1">
          {(
            [
              ['list', ListIcon, 'Upcoming'],
              ['calendar', GridIcon, 'Calendar'],
            ] as const
          ).map(([value, Icon, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setView(value)}
              aria-pressed={view === value}
              className={cx(
                'inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.82rem] transition-colors',
                view === value ? 'bg-primary-soft text-primary-deep' : 'text-ink-soft hover:bg-canvas-deep',
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Keyed rather than wrapped in AnimatePresence: a "wait" mode exit that
          never resolves would strand the outgoing view on screen. */}
      <div>
        {view === 'list' ? (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
          >
            {events.map((event) => (
              <EventCard key={event.slug} event={event} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="calendar"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mt-10"
          >
            <div className="plate overflow-hidden p-0">
              <div className="flex items-center justify-between gap-4 border-b border-secondary/25 bg-canvas-deep/50 px-5 py-4">
                <button
                  type="button"
                  onClick={() => setMonth((m) => subMonths(m, 1))}
                  className="grid h-10 w-10 place-items-center rounded-full border border-secondary/35 bg-paper text-ink transition-colors hover:border-secondary"
                >
                  <ChevronIcon className="h-4 w-4 rotate-180" />
                  <span className="sr-only">Previous month</span>
                </button>
                <h2 className="font-serif text-xl" aria-live="polite">
                  {format(month, 'MMMM yyyy')}
                </h2>
                <button
                  type="button"
                  onClick={() => setMonth((m) => addMonths(m, 1))}
                  className="grid h-10 w-10 place-items-center rounded-full border border-secondary/35 bg-paper text-ink transition-colors hover:border-secondary"
                >
                  <ChevronIcon className="h-4 w-4" />
                  <span className="sr-only">Next month</span>
                </button>
              </div>

              <div className="grid grid-cols-7 border-b border-secondary/20 bg-paper">
                {WEEKDAYS.map((day) => (
                  <div
                    key={day}
                    className="py-3 text-center text-[0.6rem] uppercase tracking-[0.16em] text-secondary-deep"
                  >
                    <span aria-hidden>{day.slice(0, 1)}</span>
                    <span className="sr-only">{day}</span>
                    <span className="hidden sm:inline" aria-hidden>
                      {day.slice(1)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7">
                {days.map((day) => {
                  const iso = toISODate(day);
                  const items = byDate.get(iso) ?? [];
                  const outside = !isSameMonth(day, month);
                  const active = activeDay === iso;

                  return (
                    <div
                      key={iso}
                      className={cx(
                        'min-h-[5.5rem] border-b border-r border-secondary/15 p-1.5 sm:min-h-[7rem] sm:p-2',
                        outside && 'bg-canvas/60',
                      )}
                    >
                      {items.length > 0 ? (
                        <button
                          type="button"
                          onClick={() => setActiveDay(active ? null : iso)}
                          aria-expanded={active}
                          className={cx(
                            'flex h-full w-full flex-col rounded-tile border p-2 text-left transition-all duration-200',
                            active
                              ? 'border-primary bg-primary-soft/70'
                              : 'border-secondary/30 bg-paper hover:-translate-y-0.5 hover:border-secondary',
                          )}
                        >
                          <span
                            className={cx(
                              'font-serif text-[0.95rem]',
                              isToday(day) ? 'text-primary-deep' : 'text-ink',
                            )}
                          >
                            {format(day, 'd')}
                          </span>
                          <span className="mt-1 line-clamp-2 text-[0.62rem] leading-tight text-ink-soft sm:text-[0.68rem]">
                            {items[0].title}
                          </span>
                          {items.length > 1 ? (
                            <span className="mt-auto text-[0.6rem] text-primary-deep">
                              +{items.length - 1} more
                            </span>
                          ) : null}
                        </button>
                      ) : (
                        <span
                          className={cx(
                            'block p-2 font-serif text-[0.95rem]',
                            outside ? 'text-ink-soft/30' : 'text-ink-soft/70',
                            isToday(day) && 'text-primary-deep',
                          )}
                        >
                          {format(day, 'd')}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <AnimatePresence>
              {activeDay && dayEvents.length > 0 ? (
                <motion.div
                  key={activeDay}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35 }}
                  className="overflow-hidden"
                >
                  <ul className="mt-6 space-y-3">
                    {dayEvents.map((event) => (
                      <li key={event.slug}>
                        <Link
                          href={route(`/events/${event.slug}`)}
                          className="plate group flex flex-wrap items-center justify-between gap-4 p-5 transition-all hover:-translate-y-0.5 hover:shadow-lift"
                        >
                          <div>
                            <p className="label text-secondary-deep">{event.kind}</p>
                            <h3 className="mt-1.5 font-serif text-[1.2rem] transition-colors group-hover:text-primary-deep">
                              {event.title}
                            </h3>
                            <p className="mt-1 text-[0.82rem] text-ink-soft">
                              {formatTime(event.startTime)}–{formatTime(event.endTime)} ·{' '}
                              {seatsLabel(event)}
                            </p>
                          </div>
                          <span className="font-serif text-[1.1rem] text-primary-deep">
                            {formatPrice(event.pricePerPerson)}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <p className="mt-6 text-center text-[0.8rem] italic text-ink-soft">
              Tap a highlighted day to see what is happening.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
