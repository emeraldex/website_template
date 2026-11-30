import type { MenuTag } from '@/templates/corner-house/data/menu';
import { tagLabels } from '@/templates/corner-house/data/menu';
import { cx } from '@/templates/corner-house/lib/format';

/** Mirrors the icon key printed at the foot of the menu card. */
const styles: Record<MenuTag, string> = {
  recommended: 'bg-primary-soft text-primary-deep border-primary/40',
  vegetarian: 'bg-secondary-soft text-secondary-deep border-secondary/40',
  chicken: 'bg-canvas-deep text-ink-soft border-secondary/30',
  beef: 'bg-canvas-deep text-ink-soft border-secondary/30',
  seafood: 'bg-canvas-deep text-ink-soft border-secondary/30',
  spicy: 'bg-canvas-deep text-ink-soft border-secondary/30',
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
