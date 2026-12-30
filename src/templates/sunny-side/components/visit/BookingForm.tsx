'use client';

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, useReducedMotion } from 'framer-motion';
import { booking, weekHours } from '@/templates/sunny-side/data/hours';
import { site } from '@/templates/sunny-side/data/site';
import {
  bookingDays,
  bookingReference,
  bookingRequestText,
  bookingSchema,
  dateChipParts,
  formatBookingDate,
  isHandoffLive,
  seatingLabel,
  seatingOptions,
  whatsappLink,
  type BookingInput,
} from '@/templates/sunny-side/lib/booking';
import { cx, formatTime } from '@/templates/sunny-side/lib/format';
import { addDays, closedDays } from '@/templates/sunny-side/lib/time';
import { useCafeNow } from '@/templates/sunny-side/lib/useCafeNow';
import { Armchair, Check } from 'lucide-react';
import { HighChair } from '@/templates/sunny-side/components/ui/high-chair-icon';
import { Icon } from '@/templates/sunny-side/components/ui/icon';

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 flex items-center gap-2 font-bold text-primary-deep">
      <span aria-hidden className="grid h-5 w-5 place-items-center rounded-full bg-primary text-xs text-ink">
        !
      </span>
      {message}
    </p>
  );
}

function Step({ n, title, children, hint }: { n: number; title: string; children: ReactNode; hint?: ReactNode }) {
  return (
    <div className="border-t-[3px] border-dashed border-ink/25 pt-6 first:border-t-0 first:pt-0">
      <div className="mb-4 flex items-center gap-3">
        <span
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-[3px] border-ink bg-secondary font-serif text-lg font-bold"
          aria-hidden
        >
          {n}
        </span>
        <div>
          <h3 className="text-2xl">{title}</h3>
          {hint ? <p className="text-sm text-ink-soft">{hint}</p> : null}
        </div>
      </div>
      {children}
    </div>
  );
}

type Result = { data: BookingInput; reference: string };

export function BookingForm() {
  const now = useCafeNow(60_000);
  const reduced = useReducedMotion();
  const [result, setResult] = useState<Result | null>(null);
  const confirmRef = useRef<HTMLHeadingElement>(null);
  const formTopRef = useRef<HTMLDivElement>(null);

  const days = useMemo(() => (now ? bookingDays(now, weekHours) : []), [now]);

  const {
    control,
    register,
    handleSubmit,
    watch,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      date: '',
      time: '',
      party: 2,
      seating: 'any',
      highChair: false,
      name: '',
      phone: '',
      notes: '',
    },
  });

  const date = watch('date');
  const time = watch('time');
  const day = days.find((d) => d.date === date);

  // Pick the first bookable day once the clock is known; drop a time that is no longer offered.
  useEffect(() => {
    if (days.length === 0) return;
    if (!days.some((d) => d.date === getValues('date'))) setValue('date', days[0].date);
  }, [days, getValues, setValue]);
  useEffect(() => {
    if (time && day && !day.slots.includes(time)) setValue('time', '');
  }, [day, time, setValue]);

  useEffect(() => {
    if (result) confirmRef.current?.focus();
  }, [result]);

  const onSubmit = (data: BookingInput) => {
    const reference = bookingReference(`${data.date}|${data.time}|${data.name}|${data.phone}|${data.party}`);
    setResult({ data, reference });
  };

  const relativeLabel = (iso: string) => {
    if (!now) return null;
    if (iso === now.date) return 'Today';
    if (iso === addDays(now.date, 1)) return 'Tomorrow';
    return null;
  };

  if (result) {
    const live = isHandoffLive();
    const message = bookingRequestText(result.data, result.reference);
    const link = whatsappLink(message);
    const first = result.data.name.trim().split(/\s+/)[0];
    return (
      <motion.div
        initial={reduced ? false : { opacity: 0, scale: 0.94, rotate: -1 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="ss-card overflow-hidden"
      >
        <div className={cx('border-b-[3px] border-ink p-6 sm:p-8', live ? 'ss-bg-mint' : 'bg-secondary')}>
          <span className="ss-sticker ss-sticker-paper" style={{ transform: 'rotate(-3deg)' }}>
            {live ? 'One last step' : 'Not sent yet'}
          </span>
          <h3 ref={confirmRef} tabIndex={-1} className="mt-4 text-3xl outline-none sm:text-4xl">
            {live ? `Almost there, ${first}!` : `Your request is ready, ${first}.`}
          </h3>
          <p className="mt-3 max-w-xl text-lg">
            {live ? (
              <>Your table is not booked until we get your message. Send it on WhatsApp and we will reply to confirm.</>
            ) : (
              <>
                Online booking is not switched on for this demo, so <strong>nothing has been sent to the cafe</strong>.
                To book, please call us on{' '}
                <a className="font-bold underline decoration-2 underline-offset-4" href={site.contact.phone.href}>
                  {site.contact.phone.display}
                </a>{' '}
                and mention the details below.
              </>
            )}
          </p>
        </div>

        <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-2">
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
            <dt className="font-bold">Reference</dt>
            <dd className="font-mono font-bold">{result.reference}</dd>
            <dt className="font-bold">When</dt>
            <dd>
              {formatBookingDate(result.data.date)}, {formatTime(result.data.time)}
            </dd>
            <dt className="font-bold">Party</dt>
            <dd>
              {result.data.party} {result.data.party === 1 ? 'guest' : 'guests'}
              {result.data.highChair ? ' + high chair' : ''}
            </dd>
            <dt className="font-bold">Seating</dt>
            <dd>{seatingLabel(result.data.seating)}</dd>
            <dt className="font-bold">Name</dt>
            <dd>{result.data.name}</dd>
            <dt className="font-bold">Phone</dt>
            <dd>{result.data.phone}</dd>
            {result.data.notes ? (
              <>
                <dt className="font-bold">Notes</dt>
                <dd>{result.data.notes}</dd>
              </>
            ) : null}
          </dl>
          <div>
            <p className="font-serif text-lg font-semibold">{live ? 'The message you will send' : 'The message we would get'}</p>
            <pre className="mt-2 whitespace-pre-wrap rounded-2xl border-[3px] border-dashed border-ink bg-canvas p-4 font-sans text-sm leading-relaxed">
              {message}
            </pre>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 border-t-[3px] border-ink p-6 sm:px-8">
          {live && link ? (
            <a href={link} target="_blank" rel="noopener noreferrer" className="ss-btn ss-btn-mint">
              Send on WhatsApp<span className="sr-only"> (opens WhatsApp in a new tab)</span>
            </a>
          ) : (
            <a href={site.contact.phone.href} className="ss-btn ss-btn-coral">
              Call {site.contact.phone.display}
            </a>
          )}
          <button
            type="button"
            className="ss-btn ss-btn-paper"
            onClick={() => {
              setResult(null);
              requestAnimationFrame(() => formTopRef.current?.scrollIntoView({ block: 'start' }));
            }}
          >
            Change details
          </button>
        </div>
      </motion.div>
    );
  }

  const fieldClass = 'ss-input mt-2';
  const closed = closedDays(weekHours);

  return (
    <div ref={formTopRef} className="scroll-mt-28">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="ss-card space-y-6 p-5 sm:p-8">
        <Step n={1} title="How many of you?" hint={`Up to ${booking.maxParty}. Bigger group? Give us a call.`}>
          <Controller
            control={control}
            name="party"
            render={({ field }) => (
              <div className="flex items-center gap-4" role="group" aria-labelledby="ss-party-label">
                <span id="ss-party-label" className="sr-only">
                  Party size
                </span>
                <button
                  type="button"
                  className="ss-btn ss-btn-paper h-14 w-14 p-0 text-2xl"
                  aria-label="One guest fewer"
                  aria-disabled={field.value <= booking.minParty}
                  onClick={() => field.onChange(Math.max(booking.minParty, field.value - 1))}
                >
                  <span aria-hidden>−</span>
                </button>
                <p className="min-w-[7rem] text-center">
                  <output aria-live="polite" className="block font-serif text-4xl font-bold leading-none">
                    {field.value}
                  </output>
                  <span className="text-sm font-bold">{field.value === 1 ? 'guest' : 'guests'}</span>
                </p>
                <button
                  type="button"
                  className="ss-btn h-14 w-14 p-0 text-2xl"
                  aria-label="One guest more"
                  aria-disabled={field.value >= booking.maxParty}
                  onClick={() => field.onChange(Math.min(booking.maxParty, field.value + 1))}
                >
                  <span aria-hidden>+</span>
                </button>
                <span className="hidden text-2xl sm:inline" aria-hidden>
                  {Array.from({ length: Math.min(field.value, 6) }, (_, i) => (
                    <Icon key={i} icon={Armchair} />
                  ))}
                  {field.value > 6 ? '…' : ''}
                </span>
              </div>
            )}
          />
          <FieldError id="ss-party-error" message={errors.party?.message} />
        </Step>

        <Step
          n={2}
          title="Pick a day"
          hint={`The next ${booking.daysAhead} days. We are closed on ${closed.join(' and ')}s.`}
        >
          {!now ? (
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6" aria-hidden>
              {Array.from({ length: 12 }, (_, i) => (
                <div key={i} className="h-[4.5rem] animate-pulse rounded-2xl border-[3px] border-ink/20 bg-canvas-deep" />
              ))}
            </div>
          ) : (
            <Controller
              control={control}
              name="date"
              render={({ field }) => (
                <fieldset aria-describedby={errors.date ? 'ss-date-error' : undefined}>
                  <legend className="sr-only">Day of your visit</legend>
                  <div className="grid grid-cols-3 gap-2 min-[400px]:grid-cols-4 sm:grid-cols-6">
                    {days.map((d, i) => {
                      const parts = dateChipParts(d.date);
                      const rel = relativeLabel(d.date);
                      return (
                        <label key={d.date} className="ss-choice">
                          <input
                            ref={i === 0 ? field.ref : undefined}
                            type="radio"
                            name={field.name}
                            value={d.date}
                            checked={field.value === d.date}
                            onChange={() => field.onChange(d.date)}
                            aria-label={`${rel ? `${rel}, ` : ''}${formatBookingDate(d.date)}`}
                          />
                          <span className="ss-choice-face flex-col justify-center gap-0 px-1 py-2 text-center">
                            <span className="text-xs font-bold uppercase">{rel ?? parts.weekday}</span>
                            <span className="font-serif text-2xl font-bold leading-tight">{parts.day}</span>
                            <span className="text-xs font-semibold">{parts.month}</span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              )}
            />
          )}
          <FieldError id="ss-date-error" message={errors.date?.message} />
        </Step>

        <Step n={3} title="Pick a time" hint={day ? `Times for ${formatBookingDate(day.date)}. Last seating is an hour before close.` : undefined}>
          {!now ? (
            <div className="h-24 animate-pulse rounded-2xl bg-canvas-deep" aria-hidden />
          ) : day ? (
            <Controller
              control={control}
              name="time"
              render={({ field }) => (
                <fieldset aria-describedby={errors.time ? 'ss-time-error' : undefined}>
                  <legend className="sr-only">Time</legend>
                  <div className="flex flex-wrap gap-2">
                    {day.slots.map((slot, i) => (
                      <label key={slot} className="ss-choice" style={{ ['--ss-on' as string]: 'var(--mint)' }}>
                        <input
                          ref={i === 0 ? field.ref : undefined}
                          type="radio"
                          name={field.name}
                          value={slot}
                          checked={field.value === slot}
                          onChange={() => field.onChange(slot)}
                        />
                        <span className="ss-choice-face min-w-[5.5rem] justify-center rounded-full px-3 py-2 font-bold">
                          {formatTime(slot)}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}
            />
          ) : (
            <p className="font-semibold">Pick a day first.</p>
          )}
          <FieldError id="ss-time-error" message={errors.time?.message} />
        </Step>

        <Step n={4} title="Where would you like to sit?">
          <Controller
            control={control}
            name="seating"
            render={({ field }) => (
              <fieldset>
                <legend className="sr-only">Seating preference</legend>
                <div className="grid gap-2 sm:grid-cols-3">
                  {seatingOptions.map((o) => (
                    <label key={o.id} className="ss-choice" style={{ ['--ss-on' as string]: 'var(--lilac)' }}>
                      <input
                        type="radio"
                        name={field.name}
                        value={o.id}
                        checked={field.value === o.id}
                        onChange={() => field.onChange(o.id)}
                      />
                      <span className="ss-choice-face">
                        <span className="text-2xl">
                          <Icon icon={o.icon} />
                        </span>
                        <span>
                          <span className="block font-bold">{o.label}</span>
                          <span className="block text-sm">{o.hint}</span>
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
          />
          <label className="ss-choice mt-3 inline-block" style={{ ['--ss-on' as string]: 'var(--primary-soft)' }}>
            <input type="checkbox" {...register('highChair')} />
            <span className="ss-choice-face">
              <span className="ss-tick" aria-hidden>
                {watch('highChair') ? <Icon icon={Check} /> : ''}
              </span>
              <span className="text-xl">
                <Icon icon={HighChair} />
              </span>
              <span className="font-bold">High chair needed</span>
            </span>
          </label>
        </Step>

        <Step n={5} title="Your details" hint="So we know who to look out for.">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ss-name" className="font-bold">
                Name
              </label>
              <input
                id="ss-name"
                autoComplete="name"
                className={fieldClass}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? 'ss-name-error' : undefined}
                {...register('name')}
              />
              <FieldError id="ss-name-error" message={errors.name?.message} />
            </div>
            <div>
              <label htmlFor="ss-phone" className="font-bold">
                Mobile number
              </label>
              <input
                id="ss-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="012-345 6789"
                className={fieldClass}
                aria-invalid={errors.phone ? true : undefined}
                aria-describedby={errors.phone ? 'ss-phone-error' : undefined}
                {...register('phone')}
              />
              <FieldError id="ss-phone-error" message={errors.phone?.message} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="ss-notes" className="font-bold">
                Anything we should know? <span className="font-normal text-ink-soft">(optional)</span>
              </label>
              <textarea
                id="ss-notes"
                rows={3}
                className={cx(fieldClass, 'resize-y')}
                placeholder="Birthday, allergies, a stroller…"
                aria-invalid={errors.notes ? true : undefined}
                aria-describedby={errors.notes ? 'ss-notes-error' : undefined}
                {...register('notes')}
              />
              <FieldError id="ss-notes-error" message={errors.notes?.message} />
            </div>
          </div>
        </Step>

        <div className="flex flex-wrap items-center gap-4 border-t-[3px] border-dashed border-ink/25 pt-6">
          <button type="submit" className="ss-btn ss-btn-coral text-lg" disabled={isSubmitting || !now}>
            Request my table
          </button>
          <p className="text-sm text-ink-soft">
            Nothing is booked until we confirm. Next you will see your request
            {isHandoffLive() ? ' and send it to us on WhatsApp.' : '.'}
          </p>
        </div>
      </form>
    </div>
  );
}
