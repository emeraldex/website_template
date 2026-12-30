'use client';

import { useState } from 'react';
import { Pic } from '@/templates/anjung-telang/components/ui/Pic';
import { common, menuCopy } from '@/templates/anjung-telang/data/copy';
import type { PictureName } from '@/templates/anjung-telang/data/gallery';
import { week } from '@/templates/anjung-telang/data/hours';
import { dishesFor, drinksIntro, sessions, tags, type Dish } from '@/templates/anjung-telang/data/menu';
import { cx, price } from '@/templates/anjung-telang/lib/format';
import type { Bi, Lang } from '@/templates/anjung-telang/lib/i18n';
import { clock, range, statusAt } from '@/templates/anjung-telang/lib/time';
import { useCafeNow } from '@/templates/anjung-telang/lib/useCafeNow';

type Filter = 'meatless' | 'noNuts' | 'mild';

const keeps: Record<Filter, (dish: Dish) => boolean> = {
  meatless: (dish) => dish.tags.includes('veg'),
  noNuts: (dish) => !dish.tags.includes('nuts'),
  mild: (dish) => !dish.tags.includes('spicy'),
};
const filters = Object.keys(keeps) as Filter[];

type Section = { id: string; name: Bi; line: Bi; hours: [number, number] | null; images: readonly string[]; dishes: readonly Dish[] };

const book: readonly Section[] = [
  ...sessions.map((s) => ({ id: s.id, name: s.name, line: s.line, hours: [s.from, s.to] as [number, number], images: s.images, dishes: dishesFor(s.id) })),
  { id: 'minuman', ...drinksIntro, hours: null, images: ['teh-telang', 'kopi-tumbuk'], dishes: dishesFor('drink') },
];

export function MenuBook({ lang }: { lang: Lang }) {
  const now = useCafeNow();
  const [on, setOn] = useState<readonly Filter[]>([]);
  const open = now ? statusAt(now, week).open : false;
  const isOn = (s: Section) => open && now !== null && s.hours !== null && now.minutes >= s.hours[0] && now.minutes < s.hours[1];

  return (
    <div className="at-shell">
      <div className="at-rule flex flex-wrap items-center gap-2.5 border-y py-4" role="group" aria-label={menuCopy.filter[lang]}>
        <span className="mr-2 font-semibold">{menuCopy.filter[lang]}</span>
        {filters.map((f) => (
          <button key={f} type="button" className="at-chip" aria-pressed={on.includes(f)} onClick={() => setOn((list) => (list.includes(f) ? list.filter((x) => x !== f) : [...list, f]))}>
            {menuCopy[f][lang]}
          </button>
        ))}
      </div>

      <div className="grid gap-x-14 lg:grid-cols-[15rem_1fr]">
        {/* The hours of the kitchen, as a ruler that follows you down the page. */}
        <nav aria-label={lang === 'ms' ? 'Waktu hidangan' : 'Serving hours'} className="sticky top-[4.5rem] z-10 -mx-5 overflow-x-auto bg-canvas px-5 py-3 [scrollbar-width:none] lg:static lg:mx-0 lg:overflow-visible lg:px-0 lg:py-14">
          <ol className="flex gap-6 whitespace-nowrap lg:sticky lg:top-32 lg:flex-col lg:gap-0">
            {book.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={cx('group flex items-baseline gap-3 py-1.5 font-semibold hover:text-secondary lg:py-3', isOn(s) && 'text-secondary')}>
                  <span className="hidden w-[6.6rem] tabular-nums text-ink-soft lg:inline">{s.hours ? clock(s.hours[0], lang).replace('tengah hari', 't/hari') : ''}</span>
                  {s.id === 'minuman' ? (lang === 'ms' ? 'Minuman' : 'Drinks') : s.name[lang]}
                  {isOn(s) ? <span aria-hidden className="h-2 w-2 self-center bg-secondary" /> : null}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div>
          {book.map((s) => {
            const shown = s.dishes.filter((dish) => on.every((f) => keeps[f](dish)));
            return (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="at-rule scroll-mt-32 border-b py-12 last:border-b-0 lg:py-16">
                <div className="grid gap-x-12 gap-y-8 xl:grid-cols-[4fr_7fr]">
                  <div>
                    <h2 id={`${s.id}-title`} className="at-h2">
                      {s.name[lang]}
                    </h2>
                    <p className="mt-2 font-semibold text-secondary">
                      {s.hours ? range(s.hours[0], s.hours[1], lang) : null}
                      {isOn(s) ? <span className="ml-3 bg-secondary px-2 py-0.5 text-white">{common.onNow[lang]}</span> : null}
                    </p>
                    <p className="mt-3 max-w-sm">{s.line[lang]}</p>
                    <div className="mt-6 grid max-w-md grid-cols-2 gap-2">
                      {s.images.map((image) => (
                        <Pic key={image} name={image as PictureName} lang={lang} className="aspect-square w-full object-cover" />
                      ))}
                    </div>
                  </div>
                  {shown.length ? (
                    <ul>
                      {shown.map((dish) => (
                        <li key={dish.id} className="at-rule grid grid-cols-[1fr_auto] gap-x-6 border-t py-5 first:border-t-0 xl:first:pt-1">
                          <h3 className="at-h3">{dish.name}</h3>
                          <p className="font-serif text-[1.15rem] font-semibold tabular-nums text-primary">{price(dish.price)}</p>
                          <p className="col-span-2 mt-1.5 max-w-[34rem]">{dish.about[lang]}</p>
                          {dish.tags.length ? (
                            <p className="col-span-2 mt-2 text-[0.95rem] font-semibold text-ink-soft">{dish.tags.filter((t) => !(t === 'veg' && dish.tags.includes('vegan'))).map((t) => tags[t].label[lang]).join(', ')}</p>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="self-start bg-canvas-deep p-5">{menuCopy.empty[lang]}</p>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
