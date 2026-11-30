'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ButtonLink } from '@/templates/corner-house/components/ui/Button';
import { SectionDivider } from '@/templates/corner-house/components/ui/SectionDivider';
import { ChatIcon, PhoneIcon, CupIcon } from '@/templates/corner-house/components/icons';
import { site, route } from '@/templates/corner-house/data/site';
import { getCafe } from '@/templates/corner-house/data/cafes';
import { readReservation, type ReservationRecord } from '@/templates/corner-house/lib/reservation';
import { isHandoffLive, reservationRequestText, whatsappLink } from '@/templates/corner-house/lib/handoff';
import { formatLongDate } from '@/templates/corner-house/lib/format';
import { formatSlotRange } from '@/templates/corner-house/lib/availability';

/**
 * Nothing is booked at this point — the guest has only filled in the form.
 * With WhatsApp configured, the last step sends the request to the cafe; without
 * it, this screen says so plainly and asks the guest to call instead.
 */
export function ReservationConfirmation() {
  const [record, setRecord] = useState<ReservationRecord | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setRecord(readReservation());
    setLoaded(true);
  }, []);

  if (!loaded) {
    return <div className="plate h-96 animate-pulse" aria-hidden />;
  }

  if (!record) {
    return (
      <div className="plate p-12 text-center">
        <CupIcon className="mx-auto h-12 w-12 text-secondary-deep" />
        <h1 className="mt-6 font-serif text-3xl">We could not find that booking request.</h1>
        <p className="mx-auto mt-4 max-w-md text-ink-soft">
          It only lives in this browser tab, so it is lost if the tab was closed. Start again —
          it only takes a minute.
        </p>
        <ButtonLink href={route('/reservations')} className="mt-8">
          Book an event
        </ButtonLink>
      </div>
    );
  }

  const live = isHandoffLive();
  const cafe = getCafe(record.cafe);
  const phone = cafe?.phone ?? { display: '', href: '' };
  const message = reservationRequestText(record);
  const waHref = whatsappLink(message);
  const first = record.name.split(' ')[0];
  const StatusIcon = live ? ChatIcon : PhoneIcon;

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
        className="plate p-8 text-center sm:p-12"
      >
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-primary/40 bg-primary-soft text-primary-deep">
          <StatusIcon className="h-7 w-7" />
        </span>

        <p className="label mt-6 text-secondary-deep">{live ? 'One last step' : 'Not sent yet'}</p>
        <h1 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
          {live ? `Almost there, ${first}.` : `Your booking request is ready, ${first}.`}
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-ink-soft">
          {live
            ? 'Your event is not booked until we receive your request. Send it to us on WhatsApp and we will reply to confirm.'
            : `Online booking is not switched on yet, so nothing has been sent to the cafe. To book, please call ${cafe?.name ?? 'the cafe'} on ${phone.display} and mention the details below.`}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {live && waHref ? (
            <ButtonLink href={waHref} size="lg" target="_blank" rel="noreferrer noopener">
              <ChatIcon className="h-5 w-5" />
              Send booking on WhatsApp
            </ButtonLink>
          ) : (
            <ButtonLink href={`tel:${phone.href}`} size="lg">
              <PhoneIcon className="h-5 w-5" />
              Call {phone.display}
            </ButtonLink>
          )}
          <ButtonLink href={route('/reservations')} variant="outline" size="lg">
            Start again
          </ButtonLink>
        </div>

        <div className="mx-auto mt-10 inline-flex flex-col items-center rounded-card border border-secondary/40 bg-canvas-deep/60 px-10 py-6">
          <span className="label text-secondary-deep">Your reference</span>
          <span className="mt-2 font-serif text-3xl tracking-wide text-ink">{record.reference}</span>
        </div>

        <dl className="mx-auto mt-10 grid max-w-2xl gap-px overflow-hidden rounded-card border border-secondary/25 bg-secondary/25 sm:grid-cols-2 [&>div:first-child]:sm:col-span-2">
          {[
            ['Cafe', cafe?.name ?? record.cafe],
            ['Date', formatLongDate(record.date)],
            ['Time', formatSlotRange(record.time, record.hours)],
            ['Number of pax', `${record.pax} pax`],
            ['Occasion', record.occasion],
          ].map(([term, value]) => (
            <div key={term} className="bg-paper px-6 py-5 text-left">
              <dt className="label text-secondary-deep">{term}</dt>
              <dd className="mt-1.5 font-serif text-[1.15rem] text-ink">{value}</dd>
            </div>
          ))}
          {record.notes ? (
            <div className="bg-paper px-6 py-5 text-left sm:col-span-2">
              <dt className="label text-secondary-deep">Your note to us</dt>
              <dd className="mt-1.5 text-[0.95rem] italic leading-relaxed text-ink-soft">
                “{record.notes}”
              </dd>
            </div>
          ) : null}
        </dl>
      </motion.div>

      {live ? (
        <div className="mt-16">
          <SectionDivider motif="mug" label="The message we will send" />
          <pre className="mx-auto mt-10 max-w-2xl whitespace-pre-wrap rounded-card border border-secondary/30 bg-paper p-7 font-sans text-[0.92rem] leading-relaxed text-ink shadow-soft">
            {message}
          </pre>
          <p className="mx-auto mt-4 max-w-2xl text-center text-[0.8rem] text-ink-soft">
            Nothing is sent until you tap send in WhatsApp.
          </p>
        </div>
      ) : null}
    </div>
  );
}
