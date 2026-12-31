import { describe, expect, it } from 'vitest';
import { templates, type TemplateInfo } from '@/templates/registry';
import { fieldsOf, filterTemplates, noFilters, readFilters, writeFilters } from './filters';

const names = (list: TemplateInfo[]) => list.map((t) => t.slug);
const corporate = (slug: string, field: string): TemplateInfo => ({ ...templates[0], slug, categories: ['Corporate'], field });
const cafes = templates.filter((t) => !t.categories.includes('Corporate'));
const withCorporate = [...cafes, corporate('hangar', 'Aviation'), corporate('rig', 'O&G')];

describe('template filters', () => {
  it('shows everything at first', () => {
    expect(filterTemplates(templates, noFilters)).toHaveLength(templates.length);
    expect(writeFilters(noFilters)).toBe('');
  });

  it('filters by category and package together', () => {
    expect(names(filterTemplates(templates, { ...noFilters, category: 'Bakery' }))).toEqual(['corner-house']);
    expect(names(filterTemplates(templates, { ...noFilters, category: 'Cafe', package: 'Hasan' }))).toEqual(['ember', 'sunny-side']);
    expect(filterTemplates(templates, { ...noFilters, category: 'Bakery', package: 'Hasan' })).toHaveLength(0);
  });

  it('offers only business fields that have a template', () => {
    expect(fieldsOf(withCorporate)).toEqual(['Aviation', 'O&G']);
    expect(names(filterTemplates(withCorporate, { category: 'Corporate', field: 'O&G', package: null }))).toEqual(['rig']);
  });

  it('finds the agriculture template', () => {
    expect(fieldsOf(templates)).toEqual(['Agriculture']);
    expect(names(filterTemplates(templates, readFilters('?category=corporate&field=agriculture', templates)))).toEqual(['tiga-tangkai']);
  });

  it('keeps the choice in the address', () => {
    const choice = { category: 'Corporate', field: 'O&G', package: 'Ihsan' } as const;
    expect(writeFilters(choice)).toBe('?category=corporate&field=o-g&package=ihsan');
    expect(readFilters(writeFilters(choice), withCorporate)).toEqual(choice);
  });

  it('ignores an address it does not know', () => {
    expect(readFilters('?category=garage&package=gold&field=aviation', withCorporate)).toEqual(noFilters);
    expect(readFilters('?category=cafe&field=aviation', withCorporate).field).toBe(null);
  });
});

describe('category labels', () => {
  it('gives every template a category, and a business field to corporate ones only', () => {
    for (const t of templates) {
      expect(t.categories.length).toBeGreaterThan(0);
      expect(Boolean(t.field)).toBe(t.categories.includes('Corporate'));
    }
  });
});
