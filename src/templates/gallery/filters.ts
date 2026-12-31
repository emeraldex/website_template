import { categories, packages, type Category, type PackageLabel, type TemplateInfo } from '@/templates/registry';

/** What the landing page is showing. `null` means "All". */
export type Filters = {
  category: Category | null;
  /** Business field. Only used with the Corporate category. */
  field: string | null;
  package: PackageLabel['name'] | null;
};

export const noFilters: Filters = { category: null, field: null, package: null };

/** 'O&G' becomes 'o-g', so a choice reads well in the page address. */
export const slug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** The business fields that have a template, so no field leads to an empty list. */
export function fieldsOf(list: TemplateInfo[]) {
  const fields = list.flatMap((t) => (t.categories.includes('Corporate') && t.field ? [t.field] : []));
  return [...new Set(fields)].sort();
}

export function filterTemplates(list: TemplateInfo[], filters: Filters) {
  return list.filter(
    (t) =>
      (!filters.category || t.categories.includes(filters.category)) &&
      (!filters.field || t.field === filters.field) &&
      (!filters.package || t.package.name === filters.package),
  );
}

/** Reads the choice from the page address and ignores anything it doesn't know. */
export function readFilters(search: string, list: TemplateInfo[]): Filters {
  const params = new URLSearchParams(search);
  const pick = <T extends string>(key: string, options: readonly T[]) =>
    options.find((option) => slug(option) === params.get(key)?.toLowerCase()) ?? null;
  const category = pick('category', categories);
  return {
    category,
    field: category === 'Corporate' ? pick('field', fieldsOf(list)) : null,
    package: pick('package', packages),
  };
}

/** The address for a choice, such as `?category=bakery&package=ihsan`. Empty for "All". */
export function writeFilters(filters: Filters) {
  const params = new URLSearchParams();
  for (const key of ['category', 'field', 'package'] as const) {
    const value = filters[key];
    if (value) params.set(key, slug(value));
  }
  const query = params.toString();
  return query ? `?${query}` : '';
}
