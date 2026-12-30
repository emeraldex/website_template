'use client';

import { useEffect, useState } from 'react';
import { cafeNow, type CafeNow } from '@/templates/anjung-telang/lib/time';

/** The cafe's time, kept up to date. Null on the server and first render, so pages never mismatch. */
export function useCafeNow(): CafeNow | null {
  const [now, setNow] = useState<CafeNow | null>(null);
  useEffect(() => {
    const tick = () => setNow(cafeNow());
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}
