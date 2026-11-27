import type { MenuTag } from '@/data/menu';
import { tagLabels } from '@/data/menu';
import { cx } from '@/lib/format';

/** Mirrors the icon key printed at the foot of the menu card. */
const styles: Record<MenuTag, string> = {
  recommended: 'bg-jade-soft text-jade-deep border-jade/40',
  vegetarian: 'bg-sage-soft text-sage-deep border-sage/40',
  chicken: 'bg-parchment-deep text-ink-soft border-sage/30',
  beef: 'bg-parchment-deep text-ink-soft border-sage/30',
  seafood: 'bg-parchment-deep text-ink-soft border-sage/30',
  spicy: 'bg-parchment-deep text-ink-soft border-sage/30',
};

export function Tag({ tag, className }: { tag: MenuTag; className?: string }) {
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-full border px-2.5 py-[3px] text-[0.62rem] uppercase tracking-[0.14em]',
        styles[tag],
        className,
      )}
    >
      {tagLabels[tag]}
    </span>
  );
}

export function TagRow({ tags, className }: { tags: MenuTag[]; className?: string }) {
  if (tags.length === 0) return null;
  return (
    <span className={cx('flex flex-wrap gap-1.5', className)}>
      {tags.map((tag) => (
        <Tag key={tag} tag={tag} />
      ))}
    </span>
  );
}
