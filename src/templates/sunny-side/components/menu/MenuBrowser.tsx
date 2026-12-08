'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  dietFilters,
  filterMenu,
  menuCategories,
  menuItems,
  type CategoryId,
  type DietFilterId,
  type MenuItem,
} from '@/templates/sunny-side/data/menu';
import { MenuCard } from '@/templates/sunny-side/components/menu/MenuCard';
import { EggFried, Sparkles, type LucideIcon } from 'lucide-react';
import { Icon } from '@/templates/sunny-side/components/ui/icon';

type Tab = CategoryId | 'all';
const TABS: { id: Tab; label: string; icon: LucideIcon }[] = [
  { id: 'all', label: 'Everything', icon: Sparkles },
  ...menuCategories.map((c) => ({ id: c.id, label: c.name, icon: c.icon })),
];

function Grid({ items, offset = 0 }: { items: MenuItem[]; offset?: number }) {
  const reduced = useReducedMotion();
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence initial={false}>
        {items.map((item, i) => (
          <motion.li
            key={item.id}
            layout={!reduced}
            initial={reduced ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
          >
            <MenuCard item={item} index={i + offset} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

export function MenuBrowser() {
  const [tab, setTab] = useState<Tab>('all');
  const [filters, setFilters] = useState<DietFilterId[]>([]);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const items = filterMenu(menuItems, tab, filters);
  const toggle = (id: DietFilterId) =>
    setFilters((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = TABS.length - 1;
    const next =
      e.key === 'ArrowRight' ? (index === last ? 0 : index + 1)
      : e.key === 'ArrowLeft' ? (index === 0 ? last : index - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setTab(TABS[next].id);
    tabRefs.current[TABS[next].id]?.focus();
  };

  const activeFilterNames = dietFilters.filter((f) => filters.includes(f.id)).map((f) => f.label.toLowerCase());

  return (
    <div>
      <div className="ss-card p-4 sm:p-5">
        <div
          role="tablist"
          aria-label="Menu sections"
          className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 pt-1 [scrollbar-width:thin]"
        >
          {TABS.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                tabRefs.current[t.id] = el;
              }}
              type="button"
              role="tab"
              id={`ss-tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls="ss-menu-panel"
              tabIndex={tab === t.id ? 0 : -1}
              onClick={() => setTab(t.id)}
              onKeyDown={(e) => onTabKey(e, i)}
              className="ss-pill shrink-0"
            >
              <Icon icon={t.icon} />
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t-[3px] border-dashed border-ink/25 pt-4">
          <p id="ss-diet-label" className="mr-1 font-serif text-lg font-semibold">
            Dietary:
          </p>
          <div role="group" aria-labelledby="ss-diet-label" className="flex flex-wrap gap-2">
            {dietFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filters.includes(f.id)}
                onClick={() => toggle(f.id)}
                className="ss-pill"
                style={{ ['--ss-on' as string]: 'var(--mint)' }}
              >
                <Icon icon={f.icon} />
                {f.label}
              </button>
            ))}
          </div>
          {filters.length > 0 ? (
            <button
              type="button"
              onClick={() => setFilters([])}
              className="ml-auto font-bold text-primary-deep underline decoration-2 underline-offset-4"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      <p className="mt-6 font-bold" aria-live="polite" aria-atomic="true">
        {items.length === 0
          ? 'No dishes match.'
          : `Showing ${items.length} ${items.length === 1 ? 'dish' : 'dishes'}${activeFilterNames.length ? ` that are ${activeFilterNames.join(' + ')}` : ''}.`}
      </p>

      <div id="ss-menu-panel" role="tabpanel" aria-labelledby={`ss-tab-${tab}`} tabIndex={0} className="mt-4 rounded-3xl">
        {items.length === 0 ? (
          <div className="ss-card mx-auto max-w-lg p-8 text-center">
            <p className="text-6xl">
              <Icon icon={EggFried} className="mx-auto" />
            </p>
            <h2 className="mt-4 text-3xl">Nothing matches all of those.</h2>
            <p className="mt-2 text-ink-soft">
              Try fewer filters, or another section. Our kitchen is happy to adapt dishes, just ask at the counter.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button type="button" className="ss-btn" onClick={() => setFilters([])}>
                Clear filters
              </button>
              {tab !== 'all' ? (
                <button type="button" className="ss-btn ss-btn-paper" onClick={() => setTab('all')}>
                  Show every section
                </button>
              ) : null}
            </div>
          </div>
        ) : tab === 'all' ? (
          <div className="space-y-14">
            {menuCategories.map((category) => {
              const inCategory = items.filter((item) => item.category === category.id);
              if (inCategory.length === 0) return null;
              return (
                <section key={category.id} aria-labelledby={`ss-cat-${category.id}`}>
                  <div className="mb-5 flex flex-wrap items-end gap-x-4 gap-y-1">
                    <h2 id={`ss-cat-${category.id}`} className="text-3xl sm:text-4xl">
                      <Icon icon={category.icon} className="mr-2" />
                      {category.name}
                    </h2>
                    <p className="pb-1 text-ink-soft">{category.blurb}</p>
                  </div>
                  <Grid items={inCategory} offset={menuCategories.indexOf(category)} />
                </section>
              );
            })}
          </div>
        ) : (
          <section aria-labelledby={`ss-cat-${tab}`}>
            <div className="mb-5 flex flex-wrap items-end gap-x-4 gap-y-1">
              <h2 id={`ss-cat-${tab}`} className="text-3xl sm:text-4xl">
                {menuCategories.find((c) => c.id === tab)?.name}
              </h2>
              <p className="pb-1 text-ink-soft">{menuCategories.find((c) => c.id === tab)?.blurb}</p>
            </div>
            <Grid items={items} />
          </section>
        )}
      </div>
    </div>
  );
}
