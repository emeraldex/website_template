'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { PancakePreview } from '@/templates/sunny-side/components/build/PancakePreview';
import type { Stack } from '@/templates/sunny-side/lib/builder';
import { Pause, Play } from 'lucide-react';
import { Icon } from '@/templates/sunny-side/components/ui/icon';

/** A few example stacks the teaser cycles through (paused under reduced motion). */
const DEMOS: Stack[] = [
  { base: 'buttermilk', height: 3, toppings: ['berries', 'cream'], sauces: ['maple'], side: 'none' },
  { base: 'matcha', height: 4, toppings: ['banana', 'coconut'], sauces: ['caramel'], side: 'iced-latte' },
  { base: 'chocolate', height: 2, toppings: ['mochi', 'sprinkles'], sauces: ['fudge'], side: 'babyccino' },
  { base: 'red-velvet', height: 5, toppings: ['cream', 'berries', 'sprinkles'], sauces: ['berry'], side: 'fruit' },
  { base: 'buckwheat', height: 3, toppings: ['egg', 'beef-bacon'], sauces: ['maple'], side: 'hashbrown' },
];

export function BuildTeaser({ className }: { className?: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const reduced = useReducedMotion();
  // The pause button only makes sense when the stacks cycle; decide after mount
  // so server and client markup match.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (reduced || paused || stopped) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % DEMOS.length), 2600);
    return () => window.clearInterval(id);
  }, [reduced, paused, stopped]);

  return (
    <div
      className={`relative ${className ?? ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <PancakePreview stack={DEMOS[i]} compact className="h-auto w-full" />
      {!mounted || reduced ? null : (
        <button
          type="button"
          onClick={() => setStopped((s) => !s)}
          aria-pressed={stopped}
          className="absolute bottom-1 right-1 grid h-10 w-10 place-items-center rounded-full border-[3px] border-ink bg-paper text-sm font-bold"
        >
          <Icon icon={stopped ? Play : Pause} className="fill-current" />
          <span className="sr-only">Pause the example stacks</span>
        </button>
      )}
    </div>
  );
}
