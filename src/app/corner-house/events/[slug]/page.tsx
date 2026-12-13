import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { events, getEvent, isPastEvent, seatsLabel, upcomingEvents } from '@/templates/corner-house/data/events';
import { site, route } from '@/templates/corner-house/data/site';
import { cafes } from '@/templates/corner-house/data/cafes';
import { ButtonLink } from '@/templates/corner-house/components/ui/Button';
import { SectionDivider } from '@/templates/corner-house/components/ui/SectionDivider';
import { EventCard } from '@/templates/corner-house/components/events/EventCard';
import { CheckIcon, ChevronIcon, ClockIcon, PinIcon } from '@/templates/corner-house/components/icons';
import { Reveal } from '@/templates/corner-house/components/ui/Reveal';
import { cafeToday, formatLongDate, formatPrice, formatTime } from '@/templates/corner-house/lib/format';
import { JsonLd, eventSchema } from '@/templates/corner-house/lib/schema';

type Params = { params: { slug: string } };

/** Whether an event has passed changes daily, so regenerate hourly. */
export const revalidate = 3600;

export function generateStaticParams() {
  if (!site.features.events) return [];
  return events.map((event) => ({ slug: event.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const event = getEvent(params.slug);
  if (!event) return { title: 'Event not found' };

  return {
    title: event.title,
    description: event.summary,
    alternates: { canonical: route(`/events/${event.slug}`) },
    openGraph: {
      title: `${event.title} · ${site.name}`,
      description: event.summary,
      url: `${site.url}${route(`/events/${event.slug}`)}`,
      type: 'article',
      images: [{ url: event.image, alt: event.title }],
    },
  };
}

export default function EventDetailPage({ params }: Params) {
  const event = getEvent(params.slug);
  if (!event || !site.features.events) notFound();

  const today = cafeToday();
  const past = isPastEvent(event, today);
  const others = upcomingEvents(today)
    .filter((item) => item.slug !== event.slug)
    .slice(0, 3);

  const bookingHref = `${route('/reservations')}?event=${encodeURIComponent(event.title)}${
    event.kind === 'Celebration' ? '&occasion=birthday' : ''
  }`;

  return (
    <>
      <article>
        <div className="shell pt-28 sm:pt-32">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-[0.78rem] text-ink-soft">
            <Link href={route('/events')} className="transition-colors hover:text-primary-deep">
              Events
            </Link>
            <ChevronIcon className="h-3 w-3 text-secondary-deep" />
            <span className="text-ink">{event.title}</span>
          </nav>
        </div>

        <header className="shell grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="label text-secondary-deep">{event.kind}</p>
            <h1 className="mt-4 text-[2.4rem] leading-[1.08] sm:text-5xl">{event.title}</h1>
            <p className="mt-6 text-[1.05rem] leading-[1.8] text-ink-soft">{event.summary}</p>

            <dl className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="flex gap-3">
                <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-secondary-deep" />
                <div>
                  <dt className="label text-secondary-deep">When</dt>
                  <dd className="mt-1 text-[0.95rem] text-ink">
                    {formatLongDate(event.date)}
                    <br />
                    {formatTime(event.startTime)} – {formatTime(event.endTime)}
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-secondary-deep" />
                <div>
                  <dt className="label text-secondary-deep">Where</dt>
                  <dd className="mt-1 text-[0.95rem] text-ink">
                    {site.name}
                    <br />
                    {site.contact.area}, {site.contact.city}
                  </dd>
                </div>
              </div>
            </dl>

            {past ? (
              <div className="mt-9 rounded-tile border border-secondary/30 bg-canvas-deep/60 p-5">
                <p className="font-serif text-[1.15rem] text-ink">This one has already happened.</p>
                <p className="mt-1 text-[0.9rem] text-ink-soft">
                  Thank you to everyone who came. See what is coming up next.
                </p>
                <ButtonLink href={route('/events')} size="sm" className="mt-4">
                  See upcoming events
                </ButtonLink>
              </div>
            ) : (
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <ButtonLink href={bookingHref} size="lg">
                  Reserve a Spot
                </ButtonLink>
                <span className="text-[0.85rem] text-ink-soft">
                  <span className="font-serif text-[1.15rem] text-primary-deep">
                    {formatPrice(event.pricePerPerson)}
                  </span>{' '}
                  per guest · {seatsLabel(event)}
                </span>
              </div>
            )}
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-secondary/30 shadow-lift">
              <Image
                src={event.image}
                alt={`${event.title} at ${site.name}`}
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 48vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </header>

        <div className="shell grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="prose-story dropcap">
            {event.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <SectionDivider motif="spark" className="my-10" />

            <p className="italic">
              Running late or need to change the booking? Ring{' '}
              {cafes.map((cafe, index) => (
                <span key={cafe.id}>
                  {index > 0 ? ' or ' : null}
                  {cafe.name} on{' '}
                  <a href={`tel:${cafe.phone.href}`} className="not-italic underline decoration-secondary underline-offset-4">
                    {cafe.phone.display}
                  </a>
                </span>
              ))}{' '}
              and we will sort it out.
            </p>
          </div>

          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="plate p-7">
              <h2 className="font-serif text-xl">What is included</h2>
              <ul className="mt-5 space-y-3">
                {event.includes.map((line) => (
                  <li key={line} className="flex gap-3 text-[0.92rem] text-ink-soft">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-secondary-deep" />
                    {line}
                  </li>
                ))}
              </ul>

              <div className="mt-7 border-t border-secondary/25 pt-6">
                <div className="flex items-baseline justify-between">
                  <span className="label text-secondary-deep">Per guest</span>
                  <span className="font-serif text-2xl text-primary-deep">
                    {formatPrice(event.pricePerPerson)}
                  </span>
                </div>
                {past ? (
                  <p className="mt-4 text-[0.85rem] italic text-ink-soft">
                    Bookings for this event have closed.
                  </p>
                ) : (
                  <>
                    {event.spotsLeft === undefined ? (
                      <p className="mt-4 text-[0.78rem] text-ink-soft">{seatsLabel(event)}</p>
                    ) : (
                      <>
                        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-canvas-deep">
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{
                              width: `${Math.round(((event.capacity - event.spotsLeft) / event.capacity) * 100)}%`,
                            }}
                          />
                        </div>
                        <p className="mt-2 text-[0.78rem] text-ink-soft">
                          {event.capacity - event.spotsLeft} of {event.capacity} seats taken
                        </p>
                      </>
                    )}

                    <ButtonLink href={bookingHref} className="mt-6 w-full">
                      Reserve a Spot
                    </ButtonLink>
                  </>
                )}
              </div>
            </div>
          </aside>
        </div>
      </article>

      {others.length > 0 ? (
        <section className="section border-t border-secondary/20 bg-canvas-deep/50">
          <div className="shell">
            <h2 className="text-center font-serif text-3xl">While you are looking</h2>
            <SectionDivider motif="cup" className="mx-auto mt-5 max-w-xs" />
            <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {others.map((item) => (
                <EventCard key={item.slug} event={item} compact />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Search engines should not be offered tickets to an event that has passed. */}
      {past ? null : <JsonLd data={eventSchema(event)} />}
    </>
  );
}
