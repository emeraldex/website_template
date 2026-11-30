import { site, route } from '@/templates/corner-house/data/site';
import { addressLines, cafes, mapEmbed, mapLink } from '@/templates/corner-house/data/cafes';
import { describeHours } from '@/templates/corner-house/lib/hours';
import { ButtonLink } from '@/templates/corner-house/components/ui/Button';
import { ClockIcon, PhoneIcon, PinIcon } from '@/templates/corner-house/components/icons';
import { Reveal } from '@/templates/corner-house/components/ui/Reveal';

export function VisitStrip() {
  return (
    <section className="section">
      <div className="shell">
        <Reveal className="plate overflow-hidden p-0">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 sm:p-12">
              <p className="label text-secondary-deep">Come and find us</p>
              <h2 className="mt-4 text-3xl leading-tight sm:text-[2.3rem]">
                Two cafes in {site.contact.area}.
              </h2>
              <p className="mt-5 max-w-md text-ink-soft">
                Pull up a chair at {cafes.map((cafe) => cafe.name).join(' or ')}. The coffee is
                on at both.
              </p>

              <ul className="mt-8 space-y-5 text-[0.95rem]">
                {cafes.map((cafe) => (
                  <li key={cafe.id} className="flex gap-4">
                    <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-secondary-deep" />
                    <span>
                      <a
                        href={mapLink(cafe)}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="font-serif text-[1.1rem] text-ink underline decoration-secondary/60 underline-offset-4 hover:text-primary-deep"
                      >
                        {cafe.name}
                      </a>
                      <span className="mt-1 block text-ink-soft">
                        {addressLines(cafe).slice(0, -1).join(', ')}
                      </span>
                      <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.88rem]">
                        <a
                          href={`tel:${cafe.phone.href}`}
                          className="inline-flex items-center gap-1.5 underline decoration-secondary/60 underline-offset-4 hover:text-primary-deep"
                        >
                          <PhoneIcon className="h-4 w-4 text-secondary-deep" />
                          {cafe.phone.display}
                        </a>
                        <span className="inline-flex items-center gap-1.5 text-ink-soft">
                          <ClockIcon className="h-4 w-4 text-secondary-deep" />
                          {describeHours(cafe.hours)}
                        </span>
                      </span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href={route('/reservations')}>Book an Event</ButtonLink>
                <ButtonLink href={route('/cafes')} variant="outline">
                  See our cafes
                </ButtonLink>
              </div>
            </div>

            <div className="grid border-t border-secondary/25 bg-canvas-deep lg:border-l lg:border-t-0">
              {cafes.map((cafe, index) => (
                <figure
                  key={cafe.id}
                  className={index > 0 ? 'relative border-t border-secondary/25' : 'relative'}
                >
                  <iframe
                    title={`Map showing ${cafe.name}`}
                    src={mapEmbed(cafe)}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block h-full min-h-[16rem] w-full grayscale-[0.25] sepia-[0.15]"
                  />
                  <figcaption className="pointer-events-none absolute left-3 top-3 rounded-full border border-secondary/40 bg-paper/95 px-3 py-1 text-[0.75rem] text-ink shadow-soft">
                    {cafe.name}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
