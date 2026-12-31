'use client';

import { useEffect, useRef, useState } from 'react';
import { categories, contactUrl, packageLabel, packages, templates } from '@/templates/registry';
import { fieldsOf, filterTemplates, noFilters, readFilters, writeFilters, type Filters } from './filters';
import { TemplateCard } from './TemplateCard';

const fields = fieldsOf(templates);
const hasCorporate = templates.some((template) => template.categories.includes('Corporate'));

/** A row of choices. Radio buttons underneath, so arrow keys and screen readers work as expected. */
function Choices<T extends string>({
  name,
  legend,
  options,
  value,
  onChange,
}: {
  name: string;
  legend: string;
  options: readonly T[];
  value: T | null;
  onChange: (value: T | null) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2.5 text-sm font-medium text-stone-600">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {[null, ...options].map((option) => (
          <label key={option ?? 'all'} className="relative cursor-pointer">
            <input
              type="radio"
              name={name}
              checked={value === option}
              onChange={() => onChange(option)}
              className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
            <span className="grid min-h-[2.75rem] min-w-[2.75rem] place-items-center rounded-full border border-stone-300 bg-white px-3.5 text-[0.95rem] text-stone-800 transition-colors peer-checked:border-stone-900 peer-checked:bg-stone-900 peer-checked:text-white peer-hover:border-stone-900 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-stone-900 sm:px-4">
              {option ?? 'All'}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Why the list is empty, in one sentence. */
function emptyTitle(filters: Filters) {
  if (filters.category === 'Corporate' && !hasCorporate) return 'No corporate template yet.';
  const kind = [filters.field, filters.category?.toLowerCase()].filter(Boolean).join(' ');
  return `No ${kind ? `${kind} ` : ''}template in the ${filters.package ? packageLabel(filters.package) : 'list'} yet.`;
}

/**
 * The landing page's filters and the list they act on. The choice is kept in
 * the page address, so a filtered list can be shared as a link.
 */
export function TemplateBrowser() {
  const [filters, setFilters] = useState<Filters>(noFilters);
  const status = useRef<HTMLParagraphElement>(null);

  // The page is static, so the address is read once it is in the browser.
  useEffect(() => setFilters(readFilters(window.location.search, templates)), []);

  const choose = (change: Partial<Filters>) => {
    const next = { ...filters, ...change };
    if (next.category !== 'Corporate') next.field = null;
    setFilters(next);
    window.history.replaceState(null, '', `${window.location.pathname}${writeFilters(next)}`);
  };
  const showAll = () => {
    choose(noFilters);
    status.current?.focus();
  };

  const shown = filterTemplates(templates, filters);
  const filtered = writeFilters(filters) !== '';

  return (
    <>
      <section aria-label="Filter the templates" className="mx-auto w-full max-w-6xl px-5 pb-8 sm:px-8">
        <div className="border-t border-stone-200 pt-7">
          <div className="flex flex-wrap gap-x-14 gap-y-6">
            <Choices
              name="category"
              legend="Category"
              options={categories}
              value={filters.category}
              onChange={(category) => choose({ category })}
            />
            {filters.category === 'Corporate' && fields.length > 0 ? (
              <Choices
                name="field"
                legend="Business field"
                options={fields}
                value={filters.field}
                onChange={(field) => choose({ field })}
              />
            ) : null}
            <Choices
              name="package"
              legend="Package"
              options={packages}
              value={filters.package}
              onChange={(name) => choose({ package: name })}
            />
          </div>
          <div className="mt-5 flex min-h-[2.75rem] flex-wrap items-center gap-x-5 text-[0.95rem] text-stone-600">
            <p ref={status} role="status" tabIndex={-1} className="outline-none">
              Showing {shown.length} of {templates.length} templates
            </p>
            {filtered ? (
              <button
                type="button"
                onClick={showAll}
                className="min-h-[2.75rem] font-medium text-stone-900 underline decoration-stone-400 underline-offset-4 hover:decoration-stone-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
              >
                Show all
              </button>
            ) : null}
          </div>
        </div>
      </section>

      <section aria-label="Template details" className="mx-auto w-full max-w-6xl space-y-10 px-5 pb-24 sm:space-y-16 sm:px-8">
        {shown.map((template, index) => (
          <TemplateCard key={template.slug} template={template} index={index} />
        ))}
        {shown.length === 0 ? (
          <div className="rounded-[2rem] border border-stone-200 bg-white px-6 py-12 shadow-sm sm:px-12 sm:py-16">
            <h2 className="font-serif text-3xl tracking-tight sm:text-4xl">{emptyTitle(filters)}</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-stone-600">
              {filters.category === 'Corporate'
                ? 'I can design one for your field, such as aviation, O&G or agriculture.'
                : 'I can design one for your business.'}
            </p>
            <a
              href={contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-[0.95rem] font-medium text-white transition hover:bg-stone-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
            >
              Tell me about your business
              <span className="sr-only"> (opens in a new tab)</span>
              <span aria-hidden>→</span>
            </a>
          </div>
        ) : null}
      </section>
    </>
  );
}
