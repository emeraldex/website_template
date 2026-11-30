import Image from 'next/image';
import type { MenuItem } from '@/templates/corner-house/data/menu';
import { TagRow } from '@/templates/corner-house/components/ui/Tag';
import { CafeAvailability } from '@/templates/corner-house/components/menu/CafeAvailability';
import { cx, formatPrice } from '@/templates/corner-house/lib/format';
import { isPriceOnRequest } from '@/templates/corner-house/data/menu';
import { site } from '@/templates/corner-house/data/site';

/**
 * The menu card. Presentational only — it takes an optional
 * `onSelect` that opens the detail modal, so one card serves the menu and the
 * home page. The title carries a stretched overlay, so the whole card is the
 * click target without wrapping it in a button.
 */
export function MenuCard({
  item,
  layout = 'grid',
  onSelect,
  priority = false,
}: {
  item: MenuItem;
  layout?: 'grid' | 'row';
  onSelect?: (item: MenuItem) => void;
  priority?: boolean;
}) {
  const clickable = Boolean(onSelect);

  const title = (
    <h3 className="font-serif text-[1.22rem] leading-snug text-ink">
      {clickable ? (
        <button
          type="button"
          onClick={() => onSelect?.(item)}
          className="text-left after:absolute after:inset-0 after:rounded-card after:content-['']"
        >
          {item.name}
          <span className="sr-only"> — see full description</span>
        </button>
      ) : (
        item.name
      )}
    </h3>
  );

  const image = (
    <div
      className={cx(
        'relative shrink-0 overflow-hidden bg-canvas-deep',
        layout === 'grid'
          ? 'aspect-[4/3] w-full rounded-tile'
          : 'h-24 w-24 rounded-full sm:h-28 sm:w-28',
      )}
    >
      <Image
        src={item.image}
        alt={`${item.name} at ${site.name}`}
        fill
        priority={priority}
        loading={priority ? undefined : 'lazy'}
        sizes={layout === 'grid' ? '(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw' : '112px'}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
    </div>
  );

  const body = (
    <div className={cx('flex flex-1 flex-col', layout === 'grid' && 'mt-5')}>
      <div className="flex items-baseline gap-3">
        {title}
        <span className="h-px flex-1 translate-y-[-2px] border-b border-dotted border-secondary/60" aria-hidden />
        <span className="shrink-0 font-serif text-[1.1rem] text-primary-deep">
          {isPriceOnRequest(item) ? 'As displayed' : formatPrice(item.price)}
        </span>
      </div>
      {item.description ? (
        <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-soft">{item.description}</p>
      ) : null}
      <CafeAvailability item={item} className="mt-4 self-start" />
      <TagRow tags={item.tags} className="mt-2" />
    </div>
  );

  return (
    <article
      className={cx(
        'plate group relative h-full p-5 transition-all duration-500',
        clickable && 'hover:-translate-y-1 hover:shadow-lift focus-within:-translate-y-1',
      )}
    >
      {layout === 'grid' ? (
        <>
          {image}
          {body}
        </>
      ) : (
        <div className="flex items-start gap-5">
          {image}
          {body}
        </div>
      )}
    </article>
  );
}
