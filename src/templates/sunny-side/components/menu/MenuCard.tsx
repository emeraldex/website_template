import Image from 'next/image';
import { art } from '@/templates/sunny-side/data/art';
import { dietTags, stickers, type MenuItem } from '@/templates/sunny-side/data/menu';
import { cx, formatMenuPrice } from '@/templates/sunny-side/lib/format';
import { Star } from 'lucide-react';
import { Icon } from '@/templates/sunny-side/components/ui/icon';

export const cardTones = ['rgb(var(--secondary))', 'rgb(var(--mint))', 'rgb(var(--lilac))', 'rgb(var(--primary-soft))', 'rgb(var(--sky))'];

/** A menu item as a sticker card: illustration, sticker badge, price tag and dietary badges. */
export function MenuCard({
  item,
  index,
  headingLevel = 3,
}: {
  item: MenuItem;
  index: number;
  headingLevel?: 2 | 3;
}) {
  const image = art[item.art];
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article className="ss-card flex h-full flex-col overflow-hidden">
      <div
        className="relative border-b-[3px] border-ink"
        style={{ background: cardTones[index % cardTones.length] }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"
          className="aspect-[4/3] h-auto w-full object-cover"
        />
        {item.sticker ? (
          <span
            className={cx('ss-sticker absolute right-3 top-3', item.sticker === 'new' ? 'ss-sticker-coral' : '')}
            style={{ transform: `rotate(${item.sticker === 'new' ? 8 : -6}deg)` }}
          >
            {item.sticker === 'fave' ? <Icon icon={Star} className="mr-1 fill-current" /> : null}
            {stickers[item.sticker]}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <Heading className="text-2xl">{item.name}</Heading>
          <p className="shrink-0 -rotate-3 rounded-xl border-[3px] border-ink bg-secondary px-2.5 py-0.5 font-serif text-xl font-bold">
            <span className="sr-only">Price: </span>
            {formatMenuPrice(item.price)}
          </p>
        </div>
        <p className="mt-2 flex-1 text-ink-soft">{item.description}</p>
        {item.tags.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Dietary information">
            {item.tags.map((tag) => (
              <li
                key={tag}
                className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-canvas px-2 py-0.5 text-sm font-bold"
              >
                <Icon icon={dietTags[tag].icon} />
                {dietTags[tag].label}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
