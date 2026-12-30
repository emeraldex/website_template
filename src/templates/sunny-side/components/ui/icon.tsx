import type { LucideIcon } from 'lucide-react';
import { cx } from '@/templates/sunny-side/lib/format';

/**
 * Inline vector icon (Lucide) sized with the surrounding text. The slightly
 * heavier stroke matches Sunny Side's chunky ink outlines. Decorative unless
 * `label` is given.
 */
export function Icon({ icon: I, label, className }: { icon: LucideIcon; label?: string; className?: string }) {
  return (
    <I
      className={cx('inline-block h-[1.1em] w-[1.1em] shrink-0 align-[-0.2em]', className)}
      strokeWidth={2.5}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
    />
  );
}

export { HighChair } from '@/templates/sunny-side/components/ui/high-chair-icon';
export { Pancakes } from '@/templates/sunny-side/components/ui/pancakes-icon';
