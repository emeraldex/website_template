'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/templates/corner-house/components/ui/Button';
import { Field, Input, Select, Textarea } from '@/templates/corner-house/components/ui/Field';
import { SectionDivider } from '@/templates/corner-house/components/ui/SectionDivider';
import { CheckIcon, ClockIcon, CloseIcon, SparkIcon } from '@/templates/corner-house/components/icons';
import { cafes, getCafe, type CafeId } from '@/templates/corner-house/data/cafes';
import { eventPackages } from '@/templates/corner-house/data/event-packages';
import {
  addHours,
  bookingReference,
  hoursForDate,
  MAX_EVENT_HOURS,
  sharedSlots,
  occasions,
  toggleSlot,
  type SlotRange,
} from '@/templates/corner-house/lib/availability';
import { MAX_PAX, reservationSchema, saveReservation, type ReservationInput } from '@/templates/corner-house/lib/reservation';
import { cx, formatPrice, formatTime, parseLocalDate, toISODate } from '@/templates/corner-house/lib/format';
import { route } from '@/templates/corner-house/data/site';

/** 180 days of forward booking — events are planned further ahead than tables. */
const MAX_DAYS_AHEAD = 180;

export function ReservationForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [today, setToday] = useState('');
  const [maxDate, setMaxDate] = useState('');

  // Dates are read on the client so a statically-cached page never ships a
  // stale "today".
  useEffect(() => {
    const now = new Date();
    setToday(toISODate(now));
    const max = new Date(now);
    max.setDate(max.getDate() + MAX_DAYS_AHEAD);
    setMaxDate(toISODate(max));
  }, []);

  const cafeFromUrl = getCafe(params.get('cafe') ?? '')?.id;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ReservationInput>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      pax: 10,
      occasion: params.get('occasion') === 'birthday' ? 'Birthday' : occasions[0],
      cafe: cafeFromUrl,
      date: '',
      time: '',
      hours: 0,
      notes: params.get('event') ? `Booking for the ${params.get('event')} event.` : '',
    },
  });

  const date = watch('date');
  const pax = Number(watch('pax')) || 0;
  const cafe = watch('cafe') as CafeId | undefined;

  // Slots span both cafes until one is chosen; then only that cafe's hours are bookable.
  const slots = useMemo(() => (date ? sharedSlots(date, cafes) : []), [date]);
  const [range, setRange] = useState<SlotRange>(null);
  const [cleared, setCleared] = useState(false);
  const chosen = cafe ? getCafe(cafe) : undefined;
  const chosenHours = date && chosen ? hoursForDate(date, chosen.hours) : null;
  const weekday = date ? parseLocalDate(date).toLocaleDateString('en-MY', { weekday: 'long' }) : '';
  const closedEverywhere = Boolean(date) && slots.length === 0;
  const chosenClosed = Boolean(date && chosen && !chosenHours);
  const bookable = (index: number) => {
    const openAt = slots[index]?.openAt ?? [];
    return cafe ? openAt.includes(cafe) : openAt.length > 0;
  };
  const pkg = eventPackages.find((p) => p.cafeId === cafe);
  const outsideRange = Boolean(pkg && pax > 0 && (pax < pkg.minPax || pax > pkg.maxPax));

  // Slots belong to a date: changing the date clears the selection.
  useEffect(() => {
    setRange(null);
    setCleared(false);
  }, [date]);

  // Choosing a cafe whose hours don't cover the selection clears it, and says so.
  useEffect(() => {
    if (!range || !cafe) return;
    const covered = slots
      .slice(range.from, range.from + range.hours)
      .every((slot) => slot.openAt.includes(cafe));
    if (!covered) {
      setRange(null);
      setCleared(true);
    }
  }, [cafe, slots, range]);

  // Mirror the selection into the form values that get validated and sent.
  useEffect(() => {
    const start = range ? slots[range.from]?.start : undefined;
    setValue('time', start ?? '', { shouldValidate: Boolean(start) });
    setValue('hours', range && start ? range.hours : 0);
  }, [range, slots, setValue]);

  const selectedStart = range ? slots[range.from]?.start : undefined;
  const selectedEnd = selectedStart && range ? addHours(selectedStart, range.hours) : undefined;

  const onSubmit = async (values: ReservationInput) => {
    const record = {
      ...values,
      reference: bookingReference(`${values.cafe}${values.date}${values.time}${values.email}`),
      placedAt: new Date().toISOString(),
    };
    // Mock "sending" — swap for the booking API / server action.
    await new Promise((resolve) => setTimeout(resolve, 650));
    saveReservation(record);
    router.push(route('/reservations/confirmation'));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="plate p-7 sm:p-10">
      <fieldset className="border-0 p-0">
        <legend className="label text-secondary-deep">Step one · when and how many</legend>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <Field label="Date" htmlFor="date" required error={errors.date?.message}>
            <Input
              id="date"
              type="date"
              min={today || undefined}
              max={maxDate || undefined}
              aria-invalid={Boolean(errors.date)}
              {...register('date')}
            />
          </Field>

          <Field
            label="Number of pax"
            htmlFor="pax"
            required
            error={errors.pax?.message}
            hint={`Guests attending, up to ${MAX_PAX}.`}
          >
            <Input
              id="pax"
              type="number"
              inputMode="numeric"
              min={1}
              max={MAX_PAX}
              step={1}
              aria-invalid={Boolean(errors.pax)}
              {...register('pax')}
            />
          </Field>
        </div>

        <div className="mt-8">
          <p id="slots-label" className="label flex items-center gap-2 text-ink">
            <ClockIcon className="h-4 w-4 text-secondary-deep" />
            Time slots<span className="text-primary-deep">*</span>
          </p>

          {!date ? (
            <p className="mt-4 text-[0.9rem] italic text-ink-soft">
              Choose a date and we will show you the available time slots.
            </p>
          ) : closedEverywhere ? (
            <p className="mt-4 rounded-tile border border-primary/40 bg-primary-soft/40 p-4 text-[0.9rem] text-ink">
              Both cafes are closed on {weekday}s — the team needs a day off too. Try another day?
            </p>
          ) : chosenClosed && chosen ? (
            <p className="mt-4 rounded-tile border border-primary/40 bg-primary-soft/40 p-4 text-[0.9rem] text-ink">
              {chosen.name} is closed on {weekday}s. Try another day, or choose the other cafe below.
            </p>
          ) : (
            <>
              <p id="slots-hint" className="mt-2 text-[0.82rem] text-ink-soft">
                {chosen && chosenHours?.open && chosenHours.close
                  ? `${chosen.name} is open ${formatTime(chosenHours.open)} – ${formatTime(chosenHours.close)} on ${weekday}s. `
                  : 'Times cover both cafes. Choose your cafe below to see just its hours. '}
                Tap a slot for one hour, then tap the slots next to it to add more — up to{' '}
                {MAX_EVENT_HOURS} hours.
              </p>
              {cleared && chosen ? (
                <p role="status" className="mt-3 rounded-tile border border-secondary/30 bg-canvas p-3 text-[0.82rem] text-ink-soft">
                  We cleared your time slots because {chosen.name} isn’t open for all of them. Please
                  pick again.
                </p>
              ) : null}
              <ul
                aria-labelledby="slots-label"
                aria-describedby="slots-hint"
                className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3"
              >
                {slots.map((slot, index) => {
                  const inRange = Boolean(range && index >= range.from && index < range.from + range.hours);
                  const available = bookable(index);
                  const isFirst = inRange && range?.from === index;
                  const isLast = inRange && range && index === range.from + range.hours - 1;
                  return (
                    <li key={slot.start}>
                      <button
                        type="button"
                        aria-pressed={inRange}
                        disabled={!available}
                        onClick={() => {
                          setCleared(false);
                          setRange((current) => toggleSlot(current, index));
                        }}
                        className={cx(
                          'w-full rounded-full border px-3 py-2.5 text-[0.85rem] tabular-nums transition-all duration-200',
                          !available && 'cursor-not-allowed border-secondary/15 bg-canvas text-ink-soft/40 line-through',
                          available && inRange && 'border-primary bg-primary-soft font-semibold text-primary-deep',
                          available &&
                            !inRange &&
                            'border-secondary/35 bg-paper text-ink hover:-translate-y-0.5 hover:border-secondary',
                          inRange && (isFirst || isLast) && 'shadow-soft',
                        )}
                      >
                        {formatTime(slot.start)} – {formatTime(slot.end)}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div
                aria-live="polite"
                className={cx(
                  'mt-4 flex flex-wrap items-center justify-between gap-3 rounded-tile border px-4 py-3 text-[0.9rem]',
                  range ? 'border-primary/40 bg-primary-soft/40 text-ink' : 'border-secondary/25 bg-canvas text-ink-soft',
                )}
              >
                {range && selectedStart && selectedEnd ? (
                  <>
                    <span>
                      <span className="font-semibold">
                        {formatTime(selectedStart)} – {formatTime(selectedEnd)}
                      </span>{' '}
                      · {range.hours} {range.hours === 1 ? 'hour' : 'hours'}
                      {range.hours === MAX_EVENT_HOURS ? ' (the maximum)' : ''}
                    </span>
                    <button
                      type="button"
                      onClick={() => setRange(null)}
                      className="inline-flex items-center gap-1 text-[0.8rem] text-ink-soft underline decoration-secondary/50 underline-offset-4 hover:text-primary-deep"
                    >
                      <CloseIcon className="h-3 w-3" />
                      Clear
                    </button>
                  </>
                ) : (
                  <span>No time slots selected yet.</span>
                )}
              </div>

              <input type="hidden" {...register('time')} />
              <input type="hidden" {...register('hours')} />
              {errors.time || errors.hours ? (
                <p role="alert" className="mt-3 text-[0.78rem] font-medium text-primary-deep">
                  {errors.time?.message ?? errors.hours?.message}
                </p>
              ) : null}
            </>
          )}
        </div>
      </fieldset>

      <SectionDivider motif="mug" className="my-10" />

      <fieldset className="border-0 p-0">
        <legend className="label text-secondary-deep">Step two · about your event</legend>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <Field label="Name" htmlFor="name" required error={errors.name?.message}>
            <Input
              id="name"
              autoComplete="name"
              placeholder="Who shall we ask for?"
              aria-invalid={Boolean(errors.name)}
              {...register('name')}
            />
          </Field>

          <Field label="Phone" htmlFor="phone" required error={errors.phone?.message}>
            <Input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+60 12-345 6789"
              aria-invalid={Boolean(errors.phone)}
              {...register('phone')}
            />
          </Field>

          <Field
            label="Email"
            htmlFor="email"
            required
            error={errors.email?.message}
            hint="Only used if we need to reach you about this booking."
            className="sm:col-span-2"
          >
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              {...register('email')}
            />
          </Field>

          <Field label="Occasion" htmlFor="occasion" className="sm:col-span-2">
            <Select id="occasion" {...register('occasion')}>
              {occasions.map((occasion) => (
                <option key={occasion} value={occasion}>
                  {occasion}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        {/* ------------------------------------------------ cafe */}
        <div className="mt-6" role="radiogroup" aria-labelledby="cafe-label" aria-describedby={errors.cafe ? 'cafe-error' : undefined}>
          <p id="cafe-label" className="label text-ink">
            Cafe<span className="ml-1 text-primary-deep">*</span>
          </p>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {cafes.map((option) => {
              const optionPkg = eventPackages.find((p) => p.cafeId === option.id);
              const selected = cafe === option.id;
              return (
                <label
                  key={option.id}
                  className={cx(
                    'relative flex cursor-pointer gap-4 rounded-tile border bg-paper p-3 pr-4 transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary',
                    selected ? 'border-primary bg-primary-soft/40' : 'border-secondary/35 hover:border-secondary',
                  )}
                >
                  <input
                    type="radio"
                    value={option.id}
                    className="sr-only"
                    {...register('cafe')}
                  />
                  <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[0.9rem] bg-canvas-deep">
                    <Image src={option.image} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-[1.08rem] leading-snug text-ink">
                      {option.name}
                    </span>
                    {optionPkg ? (
                      <span className="mt-1 block text-[0.78rem] leading-snug text-ink-soft">
                        {optionPkg.minPax}–{optionPkg.maxPax} pax · from {formatPrice(optionPkg.pricePerPax)} per pax
                      </span>
                    ) : null}
                  </span>
                  <span
                    aria-hidden
                    className={cx(
                      'mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full border',
                      selected ? 'border-primary bg-primary text-paper' : 'border-secondary/50 bg-paper',
                    )}
                  >
                    {selected ? <CheckIcon className="h-3 w-3" strokeWidth={2.4} /> : null}
                  </span>
                </label>
              );
            })}
          </div>
          {errors.cafe ? (
            <p id="cafe-error" role="alert" className="mt-2 text-[0.78rem] font-medium text-primary-deep">
              {errors.cafe.message}
            </p>
          ) : null}
          {pkg && outsideRange ? (
            <p className="mt-3 flex gap-3 rounded-tile border border-secondary/30 bg-canvas p-4 text-[0.85rem] text-ink-soft">
              <SparkIcon className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
              <span>
                Events at {getCafe(pkg.cafeId)?.shortName} are usually for {pkg.minPax}–{pkg.maxPax} pax.
                Send the request anyway and we will see what we can do.
              </span>
            </p>
          ) : null}
        </div>

        <Field
          label="Anything we should know?"
          htmlFor="notes"
          error={errors.notes?.message}
          hint="Allergies, a cake, decorations, a theme, a surprise."
          className="mt-6"
        >
          <Textarea
            id="notes"
            placeholder="It's my mum's 60th — could we have a cake with her name on it?"
            {...register('notes')}
          />
        </Field>
      </fieldset>

      <Button type="submit" size="lg" className="mt-10 w-full" disabled={isSubmitting}>
        {isSubmitting ? 'Preparing your request…' : 'Request my event booking'}
      </Button>

      <p className="mt-4 text-center text-[0.78rem] text-ink-soft">
        Nothing is confirmed until we reply. We will check the date and go through the menu with you.
      </p>
    </form>
  );
}
