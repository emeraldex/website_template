import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Reveal } from '@/templates/corner-house/components/ui/Reveal';
import { ButtonLink } from '@/templates/corner-house/components/ui/Button';
import { SectionDivider } from '@/templates/corner-house/components/ui/SectionDivider';
import { CafeGallery } from '@/templates/corner-house/components/cafes/CafeGallery';
import { ChevronIcon, ClockIcon, PhoneIcon, PinIcon, SparkIcon } from '@/templates/corner-house/components/icons';
import { addressLines, cafePath, cafes, getCafe, mapEmbed, mapLink } from '@/templates/corner-house/data/cafes';
import { site, route } from '@/templates/corner-house/data/site';
import { summariseHours } from '@/templates/corner-house/lib/hours';
import { JsonLd } from '@/templates/corner-house/lib/schema';

export const dynamicParams = false;

export function generateStaticParams() {
  return cafes.map((cafe) => ({ id: cafe.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const cafe = getCafe(params.id);
  if (!cafe) return {};
  return {
    title: { absolute: `${cafe.name} · ${site.contact.area}` },
    description: `${cafe.tagline} ${cafe.description}`,
    alternates: { canonical: cafePath(cafe) },
    openGraph: {
      title: `${cafe.name} · ${site.contact.area}`,
      description: cafe.tagline,
      url: `${site.url}${cafePath(cafe)}`,
      images: [{ url: cafe.gallery[0].src, alt: cafe.gallery[0].alt }],
    },
  };
}

export default function CafePage({ params }: { params: { id: string } }) {
  const cafe = getCafe(params.id);
  if (!cafe) notFound();

  const hero = cafe.gallery[0];
  const others = cafes.filter((other) => other.id !== cafe.id);

  return (
    <>
      {/* ------------------------------------------------ hero */}
      <section className="relative overflow-hidden border-b border-secondary/20 bg-canvas-deep/60 pb-14 pt-28 sm:pb-20 sm:pt-32">
        <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-primary-soft/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-secondary-soft/50 blur-3xl" />

        <div className="shell relative">
          <nav aria-label="Breadcrumb" className="text-[0.82rem] text-ink-soft">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href={route('/cafes')}
                  className="underline decoration-secondary/50 underline-offset-4 hover:text-primary-deep"
                >
                  Our Cafes
                </Link>
              </li>
              <li aria-hidden>
                <ChevronIcon className="h-3 w-3" />
              </li>
              <li aria-current="page" className="text-ink">
                {cafe.name}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <Reveal className="order-2 lg:order-1">
              <p className="label flex items-center gap-3 text-secondary-deep">
                <PinIcon className="h-4 w-4" />
                {cafe.address.area}, {cafe.address.city}
              </p>
              <h1 className="mt-5 text-[2.6rem] leading-[1.06] sm:text-6xl">{cafe.name}</h1>
              <p className="mt-5 font-serif text-xl italic text-primary-deep sm:text-2xl">
                {cafe.tagline}
              </p>
              <p className="mt-6 max-w-lg text-[1.02rem] leading-[1.8] text-ink-soft">
                {cafe.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={route(`/menu?cafe=${cafe.id}`)} size="lg">
                  See the menu
                </ButtonLink>
                <ButtonLink href={route(`/reservations?cafe=${cafe.id}`)} size="lg" variant="outline">
                  Book an event
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="order-1 lg:order-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] border border-secondary/30 shadow-lift">
                <Image
                  src={hero.src}
                  alt={hero.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 52vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ story + visit */}
      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <Reveal>
            <h2 className="font-serif text-3xl leading-tight sm:text-[2.3rem]">About the cafe</h2>
            <SectionDivider motif="cup" className="mt-5 max-w-xs" />
            <div className="mt-8 space-y-5 text-[1.02rem] leading-[1.85] text-ink-soft">
              {cafe.story.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {cafe.highlights.map((highlight) => (
                <li
                  key={highlight.title}
                  className="rounded-tile border border-secondary/25 bg-paper p-5"
                >
                  <SparkIcon className="h-5 w-5 text-secondary" />
                  <h3 className="mt-3 font-serif text-[1.15rem] leading-snug">{highlight.title}</h3>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">
                    {highlight.body}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <aside
              aria-labelledby="visit-heading"
              className="plate overflow-hidden p-0 lg:sticky lg:top-28"
            >
              <div className="p-7">
                <h2 id="visit-heading" className="label text-secondary-deep">
                  Visit {cafe.shortName}
                </h2>
                <ul className="mt-6 space-y-5 text-[0.95rem]">
                  <li className="flex gap-3">
                    <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-secondary-deep" />
                    <address className="not-italic leading-relaxed">
                      {addressLines(cafe).map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </li>
                  <li className="flex gap-3">
                    <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-secondary-deep" />
                    <span className="grid grid-cols-[4.5rem_1fr] gap-x-3 gap-y-0.5">
                      {summariseHours(cafe.hours).map((group) => (
                        <span key={group.days} className="contents">
                          <span className="text-ink-soft">{group.days}</span>
                          <span
                            className={
                              group.hours === 'Closed' ? 'italic text-ink-soft' : 'tabular-nums'
                            }
                          >
                            {group.hours}
                          </span>
                        </span>
                      ))}
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-secondary-deep" />
                    <a
                      href={`tel:${cafe.phone.href}`}
                      className="underline decoration-secondary/60 underline-offset-4"
                    >
                      {cafe.phone.display}
                    </a>
                  </li>
                </ul>
                <ButtonLink
                  href={mapLink(cafe)}
                  variant="outline"
                  size="sm"
                  className="mt-7"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Get directions
                </ButtonLink>
              </div>
              <iframe
                title={`Map showing ${cafe.name}`}
                src={mapEmbed(cafe)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-60 w-full border-t border-secondary/25 grayscale-[0.25] sepia-[0.15]"
              />
            </aside>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ gallery */}
      <section
        className="section border-t border-secondary/20 bg-canvas-deep/40"
        aria-labelledby="gallery-heading"
      >
        <div className="shell">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="label text-secondary-deep">Photo gallery</p>
              <h2
                id="gallery-heading"
                className="mt-3 font-serif text-3xl leading-tight sm:text-[2.3rem]"
              >
                A look inside {cafe.shortName}
              </h2>
            </div>
            <p className="text-[0.88rem] text-ink-soft">Tap a photo to see it full size.</p>
          </Reveal>
          <div className="mt-10">
            <CafeGallery photos={cafe.gallery} cafeName={cafe.name} />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ the other cafe */}
      {others.map((other) => (
        <section key={other.id} className="section">
          <div className="shell">
            <Reveal>
              <Link
                href={cafePath(other)}
                className="plate group grid items-center gap-6 p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift sm:grid-cols-[14rem_1fr_auto] sm:p-6"
              >
                <span className="relative block aspect-[4/3] overflow-hidden rounded-tile bg-canvas-deep">
                  <Image
                    src={other.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 92vw, 14rem"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </span>
                <span>
                  <span className="label block text-secondary-deep">Our other cafe</span>
                  <span className="mt-2 block font-serif text-[1.8rem] leading-tight">
                    {other.name}
                  </span>
                  <span className="mt-2 block text-[0.95rem] text-ink-soft">{other.tagline}</span>
                </span>
                <span className="inline-flex items-center gap-2 text-[0.9rem] text-primary-deep">
                  Visit {other.shortName}
                  <ChevronIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          </div>
        </section>
      ))}

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Our Cafes', item: `${site.url}${route('/cafes')}` },
            {
              '@type': 'ListItem',
              position: 2,
              name: cafe.name,
              item: `${site.url}${cafePath(cafe)}`,
            },
          ],
        }}
      />
    </>
  );
}
