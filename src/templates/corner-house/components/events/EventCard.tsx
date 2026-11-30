import Image from 'next/image';
import Link from 'next/link';
import type { CafeEvent } from '@/templates/corner-house/data/events';
import { ChevronIcon, ClockIcon } from '@/templates/corner-house/components/icons';
import { cx, formatDate, formatPrice, formatTime, parseLocalDate } from '@/templates/corner-house/lib/format';
import { site, route } from '@/templates/corner-house/data/site';

export function EventCard({ event, compact = false }: { event: CafeEvent; compact?: boolean }) {
  const date = parseLocalDate(event.date);
  const almostGone = event.spotsLeft <= Math.ceil(event.capacity * 0.25);

  return (
    <article className="plate group relative flex h-full flex-col overflow-hidden p-0">
      <div className={cx('relative w-full overflow-hidden', compact ? 'aspect-[16/9]' : 'aspect-[3/2]')}>
        <Image
          src={event.image}
          alt={`${event.title} at ${site.name}`}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 32vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 rounded-full border border-secondary/40 bg-canvas/90 px-3 py-1 text-[0.62rem] uppercase tracking-[0.16em] text-ink backdrop-blur">
          {event.kind}
        </span>
        <span className="absolute right-4 top-4 grid h-16 w-16 place-items-center rounded-full border border-secondary/40 bg-paper/95 text-center leading-none shadow-soft backdrop-blur">
          <span>
            <span className="block font-serif text-xl text-ink">{date.getDate()}</span>
            <span className="mt-0.5 block text-[0.58rem] uppercase tracking-[0.14em] text-secondary-deep">
              {date.toLocaleString('en-MY', { month: 'short' })}
            </span>
          </span>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-[1.35rem] leading-snug">
          <Link
            href={route(`/events/${event.slug}`)}
            className="transition-colors after:absolute after:inset-0 after:content-[''] hover:text-primary-deep"
          >
            {event.title}
          </Link>
        </h3>

        <p className="mt-2 flex items-center gap-2 text-[0.8rem] text-ink-soft">
          <ClockIcon className="h-4 w-4 text-secondary-deep" />
          {formatDate(event.date)} · {formatTime(event.startTime)}–{formatTime(event.endTime)}
        </p>

        <p className="mt-4 flex-1 text-[0.92rem] leading-relaxed text-ink-soft">
          {event.summary}
        </p>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-secondary/20 pt-5">
          <div>
            <span className="font-serif text-[1.15rem] text-primary-deep">
              {formatPrice(event.pricePerPerson)}
            </span>
            <span className="ml-1 text-[0.75rem] text-ink-soft">per guest</span>
          </div>
          <span
            className={cx(
              'text-[0.72rem] uppercase tracking-wide',
              almostGone ? 'text-primary-deep' : 'text-secondary-deep',
            )}
          >
            {almostGone ? `Only ${event.spotsLeft} seats left` : `${event.spotsLeft} seats left`}
          </span>
        </div>

        <span className="mt-5 inline-flex items-center gap-2 text-[0.85rem] text-ink transition-colors group-hover:text-primary-deep">
          Reserve a spot
          <ChevronIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
