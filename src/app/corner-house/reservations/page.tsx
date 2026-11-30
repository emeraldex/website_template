import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageHeader } from '@/templates/corner-house/components/ui/PageHeader';
import { ReservationForm } from '@/templates/corner-house/components/reservations/ReservationForm';
import { SectionDivider } from '@/templates/corner-house/components/ui/SectionDivider';
import { ClockIcon, PhoneIcon, SparkIcon } from '@/templates/corner-house/components/icons';
import { site, route } from '@/templates/corner-house/data/site';
import { cafes } from '@/templates/corner-house/data/cafes';
import { describeHours } from '@/templates/corner-house/lib/hours';

export const metadata: Metadata = {
  title: 'Book an Event',
  description:
    `Book a private event at ${cafes.map((cafe) => cafe.name).join(' or ')} — birthdays, showers, team lunches and family gatherings. Choose your date, start time, number of pax and cafe.`,
  alternates: { canonical: route('/reservations') },
  openGraph: {
    title: `Book an event · ${site.name}`,
    description: 'Pick a date, your number of pax and the cafe. We will plan the rest with you.',
    url: `${site.url}${route('/reservations')}`,
  },
};

const goodToKnow = [
  {
    Icon: ClockIcon,
    title: 'We confirm every event ourselves',
    body: 'Your request is not a booking yet. We check the date, then go through the menu, timing and price with you.',
  },
  {
    Icon: SparkIcon,
    title: 'Tell us about allergies',
    body: 'Write it in the notes. Our kitchen is small and plans every event menu by hand.',
  },
  {
    Icon: PhoneIcon,
    title: 'A big group or the whole cafe?',
    body: `Ring ${cafes.map((cafe) => `${cafe.name} on ${cafe.phone.display}`).join(' or ')} and we will plan it with you properly.`,
  },
];

export default function ReservationsPage() {
  return (
    <>
      <PageHeader
        label="Book an event"
        title="Plan your event with us"
        intro={`Birthdays, showers, team lunches and family gatherings at ${cafes.map((cafe) => cafe.name).join(' or ')}. Tell us the details and we will take it from there.`}
        motif="cup"
      />

      <div className="shell grid gap-12 py-14 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <Suspense
          fallback={
            <div className="plate h-[40rem] animate-pulse p-10">
              <p className="label text-secondary-deep">Loading the booking form…</p>
            </div>
          }
        >
          <ReservationForm />
        </Suspense>

        <aside className="lg:pt-4">
          <h2 className="font-serif text-2xl">Good to know</h2>
          <SectionDivider motif="spark" className="mt-4" />

          <ul className="mt-8 space-y-7">
            {goodToKnow.map(({ Icon, title, body }) => (
              <li key={title} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-secondary/35 bg-paper text-secondary-deep">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-serif text-[1.1rem] leading-snug">{title}</h3>
                  <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ink-soft">{body}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-card border border-secondary/25 bg-canvas-deep/60 p-7">
            <p className="label text-secondary-deep">Opening hours</p>
            <dl className="mt-4 space-y-4 text-[0.88rem]">
              {cafes.map((cafe) => (
                <div key={cafe.id}>
                  <dt className="font-serif text-[1.05rem] text-ink">{cafe.name}</dt>
                  <dd className="mt-1 text-ink-soft">{describeHours(cafe.hours)}</dd>
                  <dd>
                    <a href={`tel:${cafe.phone.href}`} className="underline decoration-secondary/60 underline-offset-4">
                      {cafe.phone.display}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </>
  );
}
