import { upcomingEvents } from '@/data/events';
import { EventCard } from '@/components/events/EventCard';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { cafeToday } from '@/lib/format';
import { site } from '@/data/site';

export function EventsPreview() {
  if (!site.features.events) return null;
  const soon = upcomingEvents(cafeToday()).slice(0, 3);
  if (soon.length === 0) return null;

  return (
    <section className="section">
      <div className="shell">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="label text-sage-deep">What&apos;s on</p>
            <h2 className="mt-4 text-4xl leading-tight sm:text-[2.6rem]">
              Coming up at the {site.brand.kind}
            </h2>
            <p className="mt-5 text-ink-soft">
              Small gatherings, seasonal menus and the occasional afternoon of flour-dusted
              chaos. Seats are limited by the size of our little room.
            </p>
          </div>
          <ButtonLink href="/events" variant="outline">
            See all events
          </ButtonLink>
        </Reveal>

        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {soon.map((event, index) => (
            <Reveal key={event.slug} delay={index * 0.08} as="div">
              <EventCard event={event} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
