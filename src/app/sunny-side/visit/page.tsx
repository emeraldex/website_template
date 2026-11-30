import type { Metadata } from 'next';
import Image from 'next/image';
import { art } from '@/templates/sunny-side/data/art';
import { fullAddress, mapsUrl, route, site } from '@/templates/sunny-side/data/site';
import { OpenStatus } from '@/templates/sunny-side/components/OpenStatus';
import { HoursTable } from '@/templates/sunny-side/components/visit/HoursTable';
import { BookingForm } from '@/templates/sunny-side/components/visit/BookingForm';
import { Faq } from '@/templates/sunny-side/components/visit/Faq';
import { PageHero, Sticker } from '@/templates/sunny-side/components/ui/bits';

export const metadata: Metadata = {
  title: 'Visit & book a table',
  description: `Find ${site.name} at ${fullAddress}. See if we are open right now, check our hours and request a table for up to 12, with high chairs on request.`,
  alternates: { canonical: route('/visit') },
  openGraph: {
    title: `Visit & book · ${site.name}`,
    description: 'Opening hours, directions, table booking and answers about kids, halal food, prayer rooms, Wi-Fi and parking.',
    url: route('/visit'),
  },
};

export default function VisitPage() {
  return (
    <>
      <PageHero
        eyebrow="Visit & book"
        tone="mint"
        title={
          <>
            Pull up a <span className="ss-highlight" style={{ ['--ss-hl' as string]: 'var(--secondary)' }}>chair</span>
          </>
        }
        intro="Walk-ins are always welcome. For weekends, groups and high chairs, booking a table is the easy way."
        art={
          <Image
            src={art.shopfront.src}
            alt={art.shopfront.alt}
            width={art.shopfront.width}
            height={art.shopfront.height}
            priority
            sizes="420px"
            className="mx-auto w-full max-w-md rotate-2 rounded-[2rem] border-[3px] border-ink shadow-[6px_6px_0_rgb(var(--ink))]"
          />
        }
      >
        <a href="#book" className="ss-btn ss-btn-ink">
          Book a table ↓
        </a>
      </PageHero>

      <div className="ss-shell grid gap-6 pt-4 md:grid-cols-2 lg:grid-cols-3">
        <section className="ss-tile ss-bg-mint-soft h-auto p-6" aria-labelledby="ss-now-title">
          <h2 id="ss-now-title" className="ss-eyebrow">
            Right now
          </h2>
          <OpenStatus size="lg" className="mt-3" />
          <p className="mt-4 text-sm font-semibold">Times are Malaysia time (GMT+8).</p>
        </section>

        <section className="ss-tile h-auto bg-paper p-6" aria-labelledby="ss-hours-title">
          <h2 id="ss-hours-title" className="text-2xl">
            Opening hours
          </h2>
          <div className="mt-3">
            <HoursTable />
          </div>
        </section>

        <section className="ss-tile h-auto bg-secondary-soft p-6 md:col-span-2 lg:col-span-1" aria-labelledby="ss-where-title">
          <h2 id="ss-where-title" className="text-2xl">
            Where to find us
          </h2>
          <address className="mt-3 text-lg not-italic font-semibold leading-relaxed">
            {site.name}
            <br />
            {site.contact.street}, {site.contact.suburb}
            <br />
            {site.contact.postcode} {site.contact.city}
            <br />
            {site.contact.region}
          </address>
          <p className="mt-3">
            <a href={site.contact.phone.href} className="font-bold underline decoration-2 underline-offset-4">
              {site.contact.phone.display}
            </a>
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="ss-btn ss-btn-coral">
              Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <p className="mt-4 text-sm">Metered street parking out front, a covered car park around the corner, and an easy Grab drop-off.</p>
        </section>
      </div>

      <section id="book" className="ss-shell mt-16 scroll-mt-24" aria-labelledby="ss-book-title">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Sticker tone="coral" rotate={-3}>
              Takes about a minute
            </Sticker>
            <h2 id="ss-book-title" className="mt-4 text-4xl sm:text-5xl">
              Book a table
            </h2>
          </div>
          <p className="max-w-sm text-ink-soft">
            Send us a request and we will confirm by message. Nothing is booked until we reply.
          </p>
        </div>
        <BookingForm />
      </section>

      <section className="ss-shell mt-20 grid gap-8 lg:grid-cols-[1fr_1.6fr]" aria-labelledby="ss-faq-title">
        <div>
          <Sticker tone="lilac" rotate={2}>
            Good to know
          </Sticker>
          <h2 id="ss-faq-title" className="mt-4 text-4xl sm:text-5xl">
            Questions, answered
          </h2>
          <p className="mt-3 text-ink-soft">
            Kids, halal food, prayer times, parking: the things people ask us at the counter every day.
          </p>
        </div>
        <Faq />
      </section>
    </>
  );
}
