import { upcomingEvents } from '@/templates/corner-house/data/events';
import { EventCard } from '@/templates/corner-house/components/events/EventCard';
import { ButtonLink } from '@/templates/corner-house/components/ui/Button';
import { Reveal } from '@/templates/corner-house/components/ui/Reveal';
import { cafeToday } from '@/templates/corner-house/lib/format';
import { site, route } from '@/templates/corner-house/data/site';

export function EventsPreview() {
  if (!site.features.events) return null;
  const soon = upcomingEvents(cafeToday()).slice(0, 3);
  if (soon.length === 0) return null;

  return (
    <section className="section">
      <div className="shell">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="label text-secondary-deep">What&apos;s on</p>
            <h2 className="mt-4 text-4xl leading-tight sm:text-[2.6rem]">
              Coming up at the {site.brand.kind}
            </h2>
            <p className="mt-5 text-ink-soft">
              Workshops, seasonal menus, nasyid and poetry afternoons and the occasional late-night supper club.
              Places are limited, so book early.
            </p>
          </div>
          <ButtonLink href={route('/events')} variant="outline">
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
