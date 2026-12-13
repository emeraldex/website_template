import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/templates/corner-house/components/ui/PageHeader';
import { EventsExplorer } from '@/templates/corner-house/components/events/EventsExplorer';
import { EventPackageSection } from '@/templates/corner-house/components/events/EventPackageSection';
import { Reveal } from '@/templates/corner-house/components/ui/Reveal';
import { ButtonLink } from '@/templates/corner-house/components/ui/Button';
import { CakeIcon } from '@/templates/corner-house/components/icons';
import { upcomingEvents } from '@/templates/corner-house/data/events';
import { eventPackages } from '@/templates/corner-house/data/event-packages';
import { cafes, getCafe } from '@/templates/corner-house/data/cafes';
import { site, route } from '@/templates/corner-house/data/site';
import { cafeToday } from '@/templates/corner-house/lib/format';

/**
 * "Upcoming" depends on today's date, so this page must not be frozen at build
 * time. Regenerating hourly keeps past events from lingering as bookable.
 */
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Events',
  description:
    `Upcoming events and private event packages at ${cafes.map((cafe) => cafe.name).join(' and ')} — prices per pax, group sizes and what's included.`,
  alternates: { canonical: route('/events') },
  openGraph: {
    title: `Events · ${site.name}`,
    description: 'Workshops, seasonal menus, nasyid and poetry afternoons and private celebrations.',
    url: `${site.url}${route('/events')}`,
  },
};

export default function EventsPage() {
  if (!site.features.events) notFound();
  const today = cafeToday();
  const list = upcomingEvents(today);
  const packages = eventPackages.flatMap((pkg) => {
    const cafe = getCafe(pkg.cafeId);
    return cafe ? [{ cafe, pkg }] : [];
  });

  return (
    <>
      <PageHeader
        label="What's on"
        title="Gatherings, big and very small"
        intro="Workshops, tastings, nasyid and poetry afternoons and seasonal launches. Each event has a set number of places."
        motif="cake"
      />

      <div className="shell py-14">
        {list.length > 0 ? (
          <EventsExplorer events={list} initialMonth={list[0].date} />
        ) : (
          <div className="plate mx-auto max-w-2xl p-10 text-center sm:p-14">
            <CakeIcon className="mx-auto h-12 w-12 text-secondary-deep" />
            <h2 className="mt-6 font-serif text-3xl leading-tight">Nothing on the calendar just yet.</h2>
            <p className="mx-auto mt-4 max-w-md text-ink-soft">
              We are planning the next one. Follow along on Instagram to hear first — or if you
              have a gathering of your own in mind, get in touch.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href={site.social.instagram} target="_blank" rel="noreferrer noopener">
                Follow {site.social.instagramHandle}
              </ButtonLink>
              <ButtonLink href="#private-events" variant="outline">
                Plan a private event
              </ButtonLink>
            </div>
          </div>
        )}
      </div>

      {/* ------------------------------------------------ private events */}
      <section id="private-events" className="section scroll-mt-24 border-t border-secondary/20 bg-paper/60">
        <Reveal className="shell mx-auto max-w-2xl text-center">
          <p className="label text-secondary-deep">Host your own</p>
          <h2 className="mt-4 text-4xl leading-tight sm:text-[2.6rem]">Private events at our cafes</h2>
          <p className="mx-auto mt-5 max-w-xl text-ink-soft">
            Birthdays, showers, team lunches and family gatherings. Choose the cafe that suits your
            occasion and we will take care of the rest.
          </p>
          <ul className="mt-8 flex flex-wrap justify-center gap-3">
            {packages.map(({ cafe }) => (
              <li key={cafe.id}>
                <ButtonLink href={`#events-${cafe.id}`} variant="outline" size="sm">
                  {cafe.name}
                </ButtonLink>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {packages.map(({ cafe, pkg }, index) => (
        <EventPackageSection key={cafe.id} cafe={cafe} pkg={pkg} tinted={index % 2 === 1} />
      ))}
    </>
  );
}
