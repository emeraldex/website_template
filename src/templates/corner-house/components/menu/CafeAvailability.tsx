import type { MenuItem } from '@/templates/corner-house/data/menu';
import { servedAt } from '@/templates/corner-house/data/menu';
import { cafes } from '@/templates/corner-house/data/cafes';
import { PinIcon } from '@/templates/corner-house/components/icons';
import { cx } from '@/templates/corner-house/lib/format';

/** Which cafe serves an item, as a small pill: "Both cafes" or "Kitchen only". */
export function CafeAvailability({ item, className }: { item: MenuItem; className?: string }) {
  const ids = servedAt(item);
  const everywhere = ids.length === cafes.length;
  const label = everywhere
    ? 'Both cafes'
    : `${ids.map((id) => cafes.find((cafe) => cafe.id === id)?.shortName).join(' & ')} only`;

  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-[3px] text-[0.62rem] uppercase tracking-[0.14em]',
        everywhere
          ? 'border-secondary/35 bg-paper text-secondary-deep'
          : 'border-primary/50 bg-paper font-semibold text-primary-deep',
        className,
      )}
    >
      <PinIcon className="h-3 w-3 shrink-0" />
      <span className="sr-only">Available at: </span>
      {label}
    </span>
  );
}

/** The same fact as a sentence, for the item's detail view. */
export function cafeAvailabilitySentence(item: MenuItem) {
  const names = servedAt(item).map((id) => cafes.find((cafe) => cafe.id === id)?.name);
  return names.length === cafes.length
    ? `Served at both ${names.join(' and ')}.`
    : `Only at ${names.join(' and ')}.`;
}
