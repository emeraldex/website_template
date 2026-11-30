'use client';

import { useEffect, useState } from 'react';
import { cafeNow, type CafeNow } from '@/templates/sunny-side/lib/time';

/**
 * The cafe's current time, refreshed every 30 seconds. Null during server
 * rendering and the first client render, so time-dependent UI never causes a
 * hydration mismatch: render a neutral placeholder until it arrives.
 */
export function useCafeNow(intervalMs = 30_000): CafeNow | null {
  const [now, setNow] = useState<CafeNow | null>(null);
  useEffect(() => {
    const tick = () =>
      setNow((prev) => {
        const next = cafeNow();
        return prev && prev.date === next.date && prev.minutes === next.minutes ? prev : next;
      });
    tick();
    const id = window.setInterval(tick, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}
