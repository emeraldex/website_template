import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHeader } from '@/templates/corner-house/components/ui/PageHeader';
import { Reveal } from '@/templates/corner-house/components/ui/Reveal';
import { ChevronIcon, PinIcon } from '@/templates/corner-house/components/icons';
import { addressLines, cafePath, cafes } from '@/templates/corner-house/data/cafes';
import { site, route } from '@/templates/corner-house/data/site';

export const metadata: Metadata = {
  title: 'Our Cafes',
  description: `Our cafes in ${site.contact.area}, ${site.contact.city}: ${cafes.map((cafe) => cafe.name).join(' and ')}.`,
  alternates: { canonical: route('/cafes') },
  openGraph: {
    title: `Our cafes · ${site.name}`,
    description: 'A bakery for mornings, a kitchen for lunch. Pick the one that suits your day.',
    url: `${site.url}${route('/cafes')}`,
  },
};

export default function CafesPage() {
  return (
    <>
      <PageHeader
        label="Two cafes, one family"
        title="Our Cafes"
        intro="A bakery for mornings, a kitchen for lunch. Same welcome at both."
        motif="cup"
      />

      <div className="shell py-14 sm:py-20">
        <ul className="grid gap-8 md:grid-cols-2 lg:gap-10">
          {cafes.map((cafe, index) => (
            <li key={cafe.id}>
              <Reveal delay={index * 0.1} className="h-full">
                {/* The whole pane is one link to the cafe's own page. */}
                <Link
                  href={cafePath(cafe)}
                  className="plate group flex h-full flex-col p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift focus-visible:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:p-6"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-tile bg-canvas-deep">
                    <Image
                      src={cafe.image}
                      alt={cafe.imageAlt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 768px) 92vw, 45vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-6 flex flex-1 flex-col px-1 pb-2">
                    <h2 className="font-serif text-[1.9rem] leading-tight transition-colors group-hover:text-primary-deep">
                      {cafe.name}
                    </h2>
                    <p className="mt-3 text-[0.98rem] leading-[1.8] text-ink-soft">
                      {cafe.description}
                    </p>

                    <div className="mt-6 flex gap-3 border-t border-secondary/20 pt-5">
                      <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-secondary-deep" />
                      <address className="text-[0.93rem] not-italic leading-relaxed text-ink">
                        {addressLines(cafe).map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                    </div>

                    <span className="mt-auto inline-flex items-center gap-2 self-start pt-6 text-[0.95rem] font-semibold text-primary-deep">
                      Visit {cafe.shortName}
                      <ChevronIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
