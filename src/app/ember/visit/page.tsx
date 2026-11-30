import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { addressLocality, fullAddress, mapUrl, route, site } from '@/templates/ember/data/site';
import { PageIntro } from '@/templates/ember/components/PageIntro';
import { OpenStatus } from '@/templates/ember/components/OpenStatus';
import { HoursTable } from '@/templates/ember/components/visit/HoursTable';
import { Reveal } from '@/templates/ember/components/Reveal';
import { ArrowIcon, PinIcon } from '@/templates/ember/components/icons';

const description = `Find ${site.name} at ${fullAddress}. Open until midnight Thursday and 1am Friday and Saturday. Hours, directions, contact and roastery tours.`;

export const metadata: Metadata = {
  title: 'Visit, hours & contact',
  description,
  alternates: { canonical: route('/visit') },
  openGraph: { title: `Visit · ${site.name}`, description, url: route('/visit') },
};

export default function VisitPage() {
  return (
    <>
      <PageIntro
        index="03"
        label="Find us"
        title="Bangsar,"
        accent="after dark"
        aside={<OpenStatus size="lg" className="mt-6" />}
      >
        A converted shophouse with the roaster in the front window. Walk-ins welcome until close;
        laptops welcome until 6pm.
      </PageIntro>

      <section aria-label="Address and contact" className="em-shell grid gap-12 py-16 sm:py-20 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="em-label">Address</p>
          <address className="mt-4 not-italic">
            <span className="block font-serif text-5xl uppercase leading-[0.95] sm:text-6xl">{site.address.street}</span>
            <span className="mt-2 block text-xl text-ink-soft">
              {addressLocality}
            </span>
          </address>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="em-btn em-btn-primary">
              <PinIcon className="h-4 w-4" /> Open in Google Maps
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <Link href={route('/menu')} className="em-btn em-btn-ghost">
              Order ahead
            </Link>
          </div>
          <dl className="mt-10 grid gap-6 border-t border-ink/15 pt-8 sm:grid-cols-2">
            <div>
              <dt className="em-label">Call</dt>
              <dd className="mt-2 text-lg">
                <a href={`tel:${site.contact.phone.replace(/\s/g, '')}`} className="hover:text-primary">
                  {site.contact.phoneDisplay}
                </a>
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="em-label">Email</dt>
              <dd className="mt-2 break-words text-lg">
                <a href={`mailto:${site.contact.email}`} className="hover:text-primary">
                  {site.contact.email}
                </a>
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="em-label">Wholesale</dt>
              <dd className="mt-2 break-words text-lg">
                <a href={`mailto:${site.contact.wholesaleEmail}`} className="hover:text-primary">
                  {site.contact.wholesaleEmail}
                </a>
              </dd>
            </div>
            <div>
              <dt className="em-label">Instagram</dt>
              <dd className="mt-2 text-lg">
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  {site.social.instagramHandle}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </div>
          </dl>
          {/* TEMPLATE: Muslim-friendly details. Keep only what is true for the real cafe. */}
          <div className="mt-10 border-t border-ink/15 pt-8">
            <p className="em-label">Muslim-friendly</p>
            <ul className="mt-4 space-y-2 text-ink-soft">
              <li>{site.halal}</li>
              <li>A surau is a short walk away; ask the bar for directions.</li>
            </ul>
          </div>
          <div className="mt-10 border-t border-ink/15 pt-8">
            <p className="em-label">Getting here</p>
            <ul className="mt-4 space-y-2 text-ink-soft">
              <li>LRT to Bangsar station, then a ten-minute walk or a short e-hailing ride.</li>
              <li>Street parking along the row; easier after 7pm.</li>
              <li>Step-free entrance and an accessible bathroom.</li>
              <li>A pet-free cafe; assistance animals are always welcome.</li>
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="flex items-end justify-between gap-4 border-b-2 border-primary pb-3">
            <h2 className="text-5xl sm:text-6xl">Hours</h2>
            <p className="em-mono pb-1 text-[0.72rem] uppercase tracking-[0.12em] text-ink-soft">{site.address.city} time</p>
          </div>
          <HoursTable />
          <p className="mt-4 text-sm text-ink-soft">
            Last orders 15 minutes before close. Late nights run past midnight: Friday’s hours end at 1am
            Saturday morning.
          </p>
        </Reveal>
      </section>

      <section aria-labelledby="em-tours-title" className="border-t border-ink/10 bg-canvas-deep">
        <div className="em-shell grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden border border-ink/15">
              <Image
                src="/images/ember/roastery.svg"
                alt="Illustration: a drum coffee roaster with its glowing window full of beans, and a cooling tray heaped with fresh roast."
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="em-label">Saturdays · 10am</p>
            <h2 id="em-tours-title" className="mt-3 text-6xl sm:text-7xl">
              Roastery tours
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Forty-five minutes behind the counter: green coffee, the drum, and a cupping of whatever
              came off it that week. Free, eight people at a time. Ask at the bar or email us to save a
              spot.
            </p>
            <a href={`mailto:${site.contact.email}?subject=Roastery%20tour`} className="em-btn em-btn-ghost mt-8">
              Email to book <ArrowIcon className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
