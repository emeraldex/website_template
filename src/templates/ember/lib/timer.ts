import type { BrewStep } from '@/templates/ember/data/guides';

export type TimerPosition = {
  /** Index of the current step; equals steps.length once the brew is done. */
  index: number;
  /** Seconds into the current step. */
  intoStep: number;
  /** Seconds left in the current step. */
  stepRemaining: number;
  done: boolean;
};

/** Where `elapsed` seconds lands in a list of timed steps. */
export function timerPosition(steps: readonly BrewStep[], elapsed: number): TimerPosition {
  let start = 0;
  for (let i = 0; i < steps.length; i += 1) {
    const end = start + steps[i].seconds;
    if (elapsed < end) {
      return { index: i, intoStep: elapsed - start, stepRemaining: end - elapsed, done: false };
    }
    start = end;
  }
  return { index: steps.length, intoStep: 0, stepRemaining: 0, done: true };
}

/** Elapsed seconds at which step `index` begins. */
export function stepStart(steps: readonly BrewStep[], index: number) {
  return steps.slice(0, index).reduce((sum, step) => sum + step.seconds, 0);
}
