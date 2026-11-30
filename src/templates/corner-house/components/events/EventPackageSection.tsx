import Link from 'next/link';
import { Reveal } from '@/templates/corner-house/components/ui/Reveal';
import { ButtonLink } from '@/templates/corner-house/components/ui/Button';
import { CafeGallery } from '@/templates/corner-house/components/cafes/CafeGallery';
import { CheckIcon, ChevronIcon, PinIcon, PlusIcon } from '@/templates/corner-house/components/icons';
import type { Cafe } from '@/templates/corner-house/data/cafes';
import { cafePath } from '@/templates/corner-house/data/cafes';
import type { EventPackage } from '@/templates/corner-house/data/event-packages';
import { site, route } from '@/templates/corner-house/data/site';
import { formatPrice, cx } from '@/templates/corner-house/lib/format';
import { whatsappLink } from '@/templates/corner-house/lib/handoff';

/** One cafe's private-event offer: price, guests, what's included, and photos. */
export function EventPackageSection({
  cafe,
  pkg,
  tinted = false,
}: {
  cafe: Cafe;
  pkg: EventPackage;
  tinted?: boolean;
}) {
  const headingId = `events-${cafe.id}-heading`;
  const whatsapp = whatsappLink(
    `Hello ${site.name} — I'd like to ask about a private event at ${cafe.name}.`,
  );

  const facts = [
    { label: 'Standard price', value: formatPrice(pkg.pricePerPax), unit: 'per pax' },
    { label: 'Group size', value: `${pkg.minPax}–${pkg.maxPax}`, unit: 'pax' },
    { label: 'Duration', value: pkg.duration, unit: 'per booking' },
  ];

  return (
    <section
      id={`events-${cafe.id}`}
      aria-labelledby={headingId}
      className={cx(
        'section scroll-mt-24 border-t border-secondary/20',
        tinted && 'bg-canvas-deep/40',
      )}
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <Reveal>
            <p className="label text-secondary-deep">Private events</p>
            <h2 id={headingId} className="mt-3 font-serif text-3xl leading-tight sm:text-[2.4rem]">
              {cafe.name}
            </h2>
            <p className="mt-3 flex items-center gap-2 text-[0.88rem] text-ink-soft">
              <PinIcon className="h-4 w-4 text-secondary-deep" />
              {cafe.address.street[cafe.address.street.length - 1]}, {cafe.address.area}
            </p>
            <p className="mt-6 max-w-xl text-[1.02rem] leading-[1.8] text-ink-soft">{pkg.intro}</p>

            <dl className="mt-8 grid grid-cols-3 gap-3">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col-reverse rounded-tile border border-secondary/25 bg-paper p-3.5 sm:p-5"
                >
                  <dt className="mt-1 text-[0.68rem] uppercase tracking-wide text-ink-soft">
                    {fact.label}
                  </dt>
                  <dd>
                    <span className="block whitespace-nowrap font-serif text-[1.1rem] leading-tight text-primary-deep sm:text-[1.6rem]">
                      {fact.value}
                    </span>
                    <span className="block text-[0.78rem] text-ink-soft">{fact.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href={route(`/reservations?cafe=${cafe.id}`)}>
                Book an event<span className="sr-only"> at {cafe.name}</span>
              </ButtonLink>
              {whatsapp ? (
                <ButtonLink href={whatsapp} variant="outline" target="_blank" rel="noreferrer noopener">
                  Ask on WhatsApp
                </ButtonLink>
              ) : (
                <ButtonLink href={`tel:${cafe.phone.href}`} variant="outline">
                  Call to enquire
                </ButtonLink>
              )}
              <Link
                href={cafePath(cafe)}
                className="group inline-flex items-center gap-2 px-2 text-[0.92rem] text-ink transition-colors hover:text-primary-deep"
              >
                About {cafe.shortName}
                <ChevronIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="plate h-full p-7 sm:p-8">
              <h3 className="label text-secondary-deep">What&apos;s included</h3>
              <ul className="mt-5 space-y-3.5">
                {pkg.services.map((service) => (
                  <li key={service} className="flex gap-3 text-[0.96rem] leading-snug">
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>

              {pkg.extras.length > 0 ? (
                <>
                  <h3 className="label mt-8 border-t border-secondary/20 pt-6 text-secondary-deep">
                    Extras on request
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {pkg.extras.map((extra) => (
                      <li key={extra} className="flex gap-3 text-[0.9rem] text-ink-soft">
                        <PlusIcon className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                        <span>{extra}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}

              <p className="mt-8 border-t border-secondary/20 pt-5 text-[0.82rem] leading-relaxed text-ink-soft">
                The menu, final price and timing are confirmed with you when you enquire.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <h3 className="font-serif text-2xl leading-tight sm:text-[1.8rem]">
            Events at {cafe.shortName}
          </h3>
          <p className="mt-2 text-[0.88rem] text-ink-soft">Tap a photo to see it full size.</p>
          <div className="mt-6">
            <CafeGallery photos={pkg.gallery} cafeName={`${cafe.name} events`} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
