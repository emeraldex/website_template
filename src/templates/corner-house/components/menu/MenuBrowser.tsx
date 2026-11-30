'use client';

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { CategoryId, MenuTag, MenuItem } from '@/templates/corner-house/data/menu';
import { menuCategories, menuItems, servedAt, tagLabels } from '@/templates/corner-house/data/menu';
import { cafes, type CafeId } from '@/templates/corner-house/data/cafes';
import { MenuCard } from '@/templates/corner-house/components/menu/MenuCard';
import { MenuItemModal } from '@/templates/corner-house/components/menu/MenuItemModal';
import { SectionDivider } from '@/templates/corner-house/components/ui/SectionDivider';
import { GridIcon, ListIcon, PinIcon, SearchIcon, CloseIcon } from '@/templates/corner-house/components/icons';
import { cx } from '@/templates/corner-house/lib/format';

/** Which piece of line-art divides each section. */
const categoryMotif: Record<CategoryId, 'cup' | 'mug' | 'spark' | 'croissant' | 'cake'> = {
  coffee: 'cup',
  tea: 'mug',
  cold: 'mug',
  breakfast: 'spark',
  sandwiches: 'spark',
  bowls: 'spark',
  mains: 'spark',
  sides: 'spark',
  bakes: 'croissant',
  desserts: 'cake',
}

const filterTags: MenuTag[] = ['recommended', 'vegetarian', 'chicken', 'beef', 'seafood', 'spicy'];

/**
 * The menu itself: a cafe picker, category tabs, search, dietary filters and a
 * grid/list toggle. The cafe choice lives in the URL (`/corner-house/menu?cafe=kitchen`)
 * so each cafe can link straight to its own menu.
 */
export function MenuBrowser({ initialLayout = 'grid' }: { initialLayout?: 'grid' | 'row' }) {
  const [category, setCategory] = useState<CategoryId | 'all'>('all');
  const [query, setQuery] = useState('');
  const [tags, setTags] = useState<MenuTag[]>([]);
  const [layout, setLayout] = useState<'grid' | 'row'>(initialLayout);
  const [selected, setSelected] = useState<MenuItem | null>(null);
  const [cafe, setCafe] = useState<CafeId | 'all'>('all');
  const barHidden = useHideOnScrollDown();

  // Read ?cafe= after mount, so the page itself can stay statically rendered.
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('cafe');
    const match = cafes.find((c) => c.id === fromUrl);
    if (match) setCafe(match.id);
  }, []);

  const chooseCafe = (next: CafeId | 'all') => {
    setCafe(next);
    const url = new URL(window.location.href);
    if (next === 'all') url.searchParams.delete('cafe');
    else url.searchParams.set('cafe', next);
    window.history.replaceState(window.history.state, '', url);
  };

  const cafeName = cafe === 'all' ? null : cafes.find((c) => c.id === cafe)?.name;

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (cafe !== 'all' && !servedAt(item).includes(cafe)) return false;
      if (category !== 'all' && item.category !== category) return false;
      if (tags.length > 0 && !tags.every((tag) => item.tags.includes(tag))) return false;
      if (!needle) return true;
      return (
        item.name.toLowerCase().includes(needle) ||
        (item.description?.toLowerCase().includes(needle) ?? false) ||
        item.tags.some((tag) => tagLabels[tag].toLowerCase().includes(needle)) ||
        servedAt(item).some((id) =>
          cafes.find((cafe) => cafe.id === id)?.name.toLowerCase().includes(needle),
        )
      );
    });
  }, [cafe, category, query, tags]);

  const grouped = useMemo(() => {
    return menuCategories
      .map((cat) => ({ cat, items: results.filter((item) => item.category === cat.id) }))
      .filter((group) => group.items.length > 0);
  }, [results]);

  const toggleTag = (tag: MenuTag) =>
    setTags((current) =>
      current.includes(tag) ? current.filter((t) => t !== tag) : [...current, tag],
    );

  const filtersActive = query !== '' || tags.length > 0 || category !== 'all';

  return (
    <div>
      {/* ------------------------------------------------ controls */}
      {/* Marks where the bar sits before it sticks; see useHideOnScrollDown. */}
      <div ref={barHidden.sentinel} aria-hidden className="h-px" />
      <div
        ref={barHidden.bar}
        className={cx(
          'sticky top-[76px] z-30 -mx-5 border-y border-secondary/20 bg-canvas/90 px-5 py-4 backdrop-blur-md transition-[transform,opacity] duration-300 ease-out sm:-mx-8 sm:px-8',
          barHidden.hidden && 'pointer-events-none -translate-y-full opacity-0',
        )}
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3 sm:flex-nowrap">
            <label className="relative w-full sm:w-auto">
              <span className="sr-only">Show the menu for</span>
              <PinIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary-deep" />
              <select
                value={cafe}
                onChange={(event) => chooseCafe(event.target.value as CafeId | 'all')}
                className={cx(
                  'w-full appearance-none rounded-full border bg-paper py-3 pl-11 pr-10 text-[0.92rem] focus:border-secondary focus:outline-none sm:w-auto',
                  cafe === 'all' ? 'border-secondary/35 text-ink' : 'border-primary bg-primary-soft text-primary-deep',
                )}
              >
                <option value="all">Both cafes</option>
                {cafes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <svg
                aria-hidden
                viewBox="0 0 12 12"
                className="pointer-events-none absolute right-4 top-1/2 h-3 w-3 -translate-y-1/2 text-secondary-deep"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M2.5 4.5 6 8l3.5-3.5" />
              </svg>
            </label>

            <div className="relative min-w-0 flex-1">
              <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary-deep" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Looking for something in particular?"
                aria-label="Search the menu"
                className="w-full rounded-full border border-secondary/35 bg-paper py-3 pl-11 pr-4 text-[0.92rem] placeholder:text-ink-soft/50 focus:border-secondary focus:outline-none"
              />
            </div>

            <div className="hidden items-center gap-1 rounded-full border border-secondary/35 bg-paper p-1 sm:flex">
              {(
                [
                  ['grid', GridIcon, 'Grid view'],
                  ['row', ListIcon, 'List view'],
                ] as const
              ).map(([value, Icon, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setLayout(value)}
                  aria-pressed={layout === value}
                  className={cx(
                    'grid h-9 w-9 place-items-center rounded-full transition-colors',
                    layout === value ? 'bg-primary-soft text-primary-deep' : 'text-ink-soft hover:bg-canvas-deep',
                  )}
                >
                  <Icon className="h-[1.1rem] w-[1.1rem]" />
                  <span className="sr-only">{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            <Chip active={category === 'all'} onClick={() => setCategory('all')}>
              Everything
            </Chip>
            {menuCategories.map((cat) => (
              <Chip key={cat.id} active={category === cat.id} onClick={() => setCategory(cat.id)}>
                {cat.name}
              </Chip>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="label mr-1 text-secondary-deep">Filter</span>
            {filterTags.map((tag) => (
              <Chip key={tag} small active={tags.includes(tag)} onClick={() => toggleTag(tag)}>
                {tagLabels[tag]}
              </Chip>
            ))}
            {filtersActive ? (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setTags([]);
                  setCategory('all');
                }}
                className="ml-1 inline-flex items-center gap-1 text-[0.75rem] text-ink-soft underline decoration-secondary/50 underline-offset-4 hover:text-primary-deep"
              >
                <CloseIcon className="h-3 w-3" />
                Clear
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* ------------------------------------------------ results */}
      <p aria-live="polite" className="mt-6 text-[0.82rem] text-ink-soft">
        {results.length} {results.length === 1 ? 'thing' : 'things'} on the menu
        {cafeName ? ` at ${cafeName}` : ''}
        {filtersActive ? ' matching what you asked for' : ''}.
      </p>

      {grouped.length === 0 ? (
        <div className="plate mt-8 p-12 text-center">
          <h2 className="font-serif text-2xl">Nothing quite matches.</h2>
          <p className="mt-3 text-ink-soft">
            Try a gentler search — or ask us in person, the specials board changes weekly.
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-16">
          {grouped.map(({ cat, items }) => (
            <section key={cat.id} aria-labelledby={`cat-${cat.id}`}>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 id={`cat-${cat.id}`} className="font-serif text-[1.9rem] leading-tight">
                  {cat.name}
                </h2>
                <p className="max-w-md text-[0.88rem] italic text-ink-soft">{cat.blurb}</p>
              </div>
              <SectionDivider
                motif={categoryMotif[cat.id]}
                className="mt-4"
              />

              <div
                className={cx(
                  'mt-8 grid gap-6',
                  layout === 'grid' ? 'sm:grid-cols-2 lg:grid-cols-3' : 'lg:grid-cols-2',
                )}
              >
                {items.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    layout={layout}
                    onSelect={setSelected}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      <MenuItemModal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

/** Below this width the sticky search-and-filter bar tucks away on scroll. */
const COMPACT_QUERY = '(max-width: 1023px)';

/**
 * On phones and tablets the sticky bar covers much of the screen, so it hides
 * while the guest scrolls down through the cards and comes back as soon as
 * they scroll up. It never hides before it has stuck, or while focus is inside
 * it (someone typing a search, with the keyboard open). Desktop is unchanged.
 */
function useHideOnScrollDown() {
  const [hidden, setHidden] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const compact = window.matchMedia(COMPACT_QUERY);
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      const stuck = (sentinel.current?.getBoundingClientRect().top ?? 1) <= 76;
      const focused = Boolean(bar.current?.contains(document.activeElement));

      if (!compact.matches || !stuck || focused) setHidden(false);
      else if (delta > 6) setHidden(true);
      else if (delta < -6) setHidden(false);

      if (Math.abs(delta) > 6) lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const show = () => setHidden(false);

    window.addEventListener('scroll', onScroll, { passive: true });
    compact.addEventListener('change', show);
    const barEl = bar.current;
    barEl?.addEventListener('focusin', show);
    return () => {
      window.removeEventListener('scroll', onScroll);
      compact.removeEventListener('change', show);
      barEl?.removeEventListener('focusin', show);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return { hidden, bar, sentinel };
}

function Chip({
  active,
  small,
  onClick,
  children,
}: {
  active: boolean;
  small?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cx(
        'whitespace-nowrap rounded-full border transition-all duration-300',
        small ? 'px-3 py-1.5 text-[0.72rem]' : 'px-4 py-2 text-[0.85rem]',
        active
          ? 'border-primary bg-primary-soft text-primary-deep'
          : 'border-secondary/30 bg-paper text-ink-soft hover:border-secondary hover:text-ink',
      )}
    >
      {children}
    </button>
  );
}
