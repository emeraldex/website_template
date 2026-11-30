/**
 * Opening hours, Monday first, in the roastery's own timezone (site.timeZone).
 *
 * TEMPLATE: demo hours. `open` and `close` are "HH:MM" (24-hour). A close time
 * at or before the open time runs past midnight into the next day, so
 * { open: '08:00', close: '01:00' } means 8am until 1am the following morning,
 * and '00:00' means midnight. Set both to null for a closed day.
 */
export type DayHours = {
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  open: string | null;
  close: string | null;
  /** Shown beside the day in the hours table. */
  note?: string;
};

export const hours: DayHours[] = [
  { day: 'Monday', open: '07:00', close: '22:00' },
  { day: 'Tuesday', open: '07:00', close: '23:00', note: 'Roast day' },
  { day: 'Wednesday', open: '07:00', close: '23:00' },
  { day: 'Thursday', open: '07:00', close: '00:00' },
  { day: 'Friday', open: '07:00', close: '01:00', note: 'Roast day · open late' },
  { day: 'Saturday', open: '08:00', close: '01:00', note: 'Open late' },
  { day: 'Sunday', open: '08:00', close: '21:00' },
];

/** Orders close this many minutes before closing time. */
export const lastOrderMinutes = 15;

/** The soonest a pickup can be, in minutes from now. */
export const pickupLeadMinutes = 10;

/** Pickup slots are offered at this interval, in minutes. */
export const pickupStepMinutes = 10;
