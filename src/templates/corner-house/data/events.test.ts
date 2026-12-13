import { describe, expect, it } from 'vitest';
import { events, isPastEvent, seatsLabel, upcomingEvents } from '@/templates/corner-house/data/events';

describe('upcomingEvents', () => {
  it('returns nothing once every event has passed — no stale fallback', () => {
    const last = new Date(events.map((e) => e.date).sort().at(-1)! + 'T00:00:00Z');
    last.setUTCDate(last.getUTCDate() + 1);
    expect(upcomingEvents(last.toISOString().slice(0, 10))).toEqual([]);
  });

  it('returns everything, soonest first, before the season starts', () => {
    const list = upcomingEvents('2026-01-01');
    expect(list).toHaveLength(events.length);
    const dates = list.map((e) => e.date);
    expect(dates).toEqual([...dates].sort());
  });

  it('still counts an event as upcoming on its own day', () => {
    const first = upcomingEvents('2026-01-01')[0];
    expect(upcomingEvents(first.date)).toContainEqual(first);
  });
});

describe('isPastEvent', () => {
  const event = events[0];
  it('is false on the day itself and true the day after', () => {
    expect(isPastEvent(event, event.date)).toBe(false);
    const next = new Date(event.date + 'T00:00:00Z');
    next.setUTCDate(next.getUTCDate() + 1);
    expect(isPastEvent(event, next.toISOString().slice(0, 10))).toBe(true);
  });
});

describe('event data', () => {
  it('has unique slugs', () => {
    const slugs = events.map((e) => e.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('never reports more seats left than the room holds', () => {
    for (const e of events) {
      if (e.spotsLeft === undefined) continue;
      expect(e.spotsLeft).toBeGreaterThanOrEqual(0);
      expect(e.spotsLeft).toBeLessThanOrEqual(e.capacity);
    }
  });

  it('ships without a fixed seats-left count, so the template never shows false scarcity', () => {
    for (const e of events) expect(e.spotsLeft).toBeUndefined();
  });

  it('shows capacity when there is no live count, and seats left when there is', () => {
    const e = events[0];
    expect(seatsLabel({ ...e, spotsLeft: undefined })).toBe(`Up to ${e.capacity} guests`);
    expect(seatsLabel({ ...e, spotsLeft: 3 })).toBe(`3 of ${e.capacity} seats left`);
  });

  it('ends every event after it starts', () => {
    for (const e of events) expect(e.endTime > e.startTime).toBe(true);
  });
});
