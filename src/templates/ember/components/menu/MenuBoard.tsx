'use client';

import Image from 'next/image';
import { useState } from 'react';
import { menuCategories, menuItems, type MenuItem } from '@/templates/ember/data/menu';
import { useCart } from '@/templates/ember/components/cart/CartProvider';
import { DrinkBuilder } from '@/templates/ember/components/menu/DrinkBuilder';
import { PlusIcon } from '@/templates/ember/components/icons';
import { drinkLine } from '@/templates/ember/lib/cart';
import { cx, formatPrice } from '@/templates/ember/lib/format';
import { Reveal } from '@/templates/ember/components/Reveal';

const tagLabels: Record<NonNullable<MenuItem['tags']>[number], string> = {
  vegan: 'VG',
  'gluten-free': 'GF',
  house: 'House',
  late: 'Late',
};

const tagTitles: Record<NonNullable<MenuItem['tags']>[number], string> = {
  vegan: 'Vegan',
  'gluten-free': 'Gluten-free',
  house: 'House favourite',
  late: 'Late-night special',
};

/**
 * The menu as a dark board: names, dotted leaders and mono prices. Drinks with
 * options open the builder; counter items go straight into the order.
 */
export function MenuBoard() {
  const [building, setBuilding] = useState<MenuItem | null>(null);
  const { add } = useCart();

  const choose = (item: MenuItem) => {
    if (item.options.length > 0) setBuilding(item);
    else add(drinkLine(item, {}, 1));
  };

  return (
    <>
      <nav aria-label="Menu sections" className="sticky top-[var(--em-header-h)] z-30 -mx-5 border-y border-ink/10 bg-canvas/95 px-5 backdrop-blur sm:mx-0 sm:px-0">
        <ul className="em-carousel flex gap-2 overflow-x-auto py-3">
          {menuCategories.map((category) => (
            <li key={category.id} className="shrink-0">
              <a href={`#${category.id}`} className="em-chip hover:border-primary hover:text-primary">
                {category.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-10 grid gap-x-16 gap-y-16 lg:grid-cols-2">
        {menuCategories.map((category, ci) => {
          const items = menuItems.filter((item) => item.category === category.id);
          return (
            <Reveal as="section" key={category.id} className="scroll-mt-32" delay={(ci % 2) * 0.06}>
              <div id={category.id} className="scroll-mt-36" />
              <div className="flex items-end gap-5 border-b-2 border-primary pb-4">
                <div className="relative hidden h-24 w-32 shrink-0 overflow-hidden border border-ink/15 sm:block">
                  <Image src={category.image} alt={category.imageAlt} fill sizes="128px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="em-label">0{ci + 1}</p>
                  <h2 className="mt-1 text-5xl sm:text-6xl">{category.name}</h2>
                </div>
              </div>
              <p className="mt-3 text-sm text-ink-soft">{category.blurb}</p>
              <ul className="mt-4">
                {items.map((item) => (
                  <li key={item.id} className="border-b border-dashed border-ink/15">
                    <button
                      type="button"
                      onClick={() => choose(item)}
                      className="group flex w-full items-start gap-4 py-4 text-left"
                      aria-haspopup={item.options.length > 0 ? 'dialog' : undefined}
                    >
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline">
                          <span className="font-serif text-2xl uppercase leading-tight tracking-[0.01em] text-ink transition-colors group-hover:text-primary sm:text-[1.7rem]">
                            {item.name}
                          </span>
                          {item.tags?.map((tag) => (
                            <abbr
                              key={tag}
                              title={tagTitles[tag]}
                              className={cx(
                                'em-mono ml-2 shrink-0 self-center rounded-sm px-1.5 py-0.5 text-[0.62rem] uppercase tracking-[0.08em] no-underline',
                                tag === 'late' || tag === 'house' ? 'bg-primary-soft text-primary' : 'border border-ink/25 text-ink-soft',
                              )}
                            >
                              {tagLabels[tag]}
                            </abbr>
                          ))}
                          <span className="em-leader" aria-hidden />
                          <span className="em-mono shrink-0 text-base text-ink">{formatPrice(item.price)}</span>
                        </span>
                        <span className="mt-1 block text-[0.92rem] leading-snug text-ink-soft">{item.description}</span>
                      </span>
                      <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/25 text-ink transition group-hover:border-primary group-hover:bg-primary group-hover:text-canvas">
                        <PlusIcon className="h-4 w-4" />
                        <span className="sr-only">
                          {item.options.length > 0 ? `Customise and add ${item.name}` : `Add ${item.name} to order`}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>

      <DrinkBuilder item={building} onClose={() => setBuilding(null)} />
    </>
  );
}
