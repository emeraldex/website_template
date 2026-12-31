import Image from 'next/image';
import Link from 'next/link';
import { packageLabel, templates, type TemplateInfo } from '@/templates/registry';

/** One template on the landing page. `index` is its place in the list being shown. */
export function TemplateCard({ template, index }: { template: TemplateInfo; index: number }) {
  return (
    <article
      aria-labelledby={`tpl-${template.slug}`}
      className="grid items-center gap-8 rounded-[2rem] border border-stone-200 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12"
    >
      <Link
        href={`/${template.slug}`}
        className={`group block overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900 ${
          index % 2 === 1 ? 'lg:order-2' : ''
        }`}
        aria-label={`Open the ${template.name} template`}
      >
        <span className="flex items-center gap-1.5 border-b border-stone-200 bg-stone-100 px-4 py-2.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
          <span className="ml-3 truncate rounded-md bg-white px-3 py-0.5 text-[0.7rem] text-stone-500">
            /{template.slug}
          </span>
        </span>
        <span className="relative block aspect-[16/10] overflow-hidden">
          <Image
            src={template.preview}
            alt={`The ${template.name} home page`}
            fill
            sizes="(max-width: 1024px) 92vw, 640px"
            className="object-cover object-top transition duration-700 group-hover:scale-[1.02]"
            priority={index === 0}
          />
        </span>
      </Link>

      <div>
        <p className="text-sm font-medium text-stone-500">
          <span className="tabular-nums">0{templates.indexOf(template) + 1}</span> · {template.kind}
        </p>
        <h2 id={`tpl-${template.slug}`} className="mt-3 font-serif text-4xl tracking-tight">
          {template.name}
        </h2>
        <ul aria-label="Category" className="mt-3 flex flex-wrap gap-2">
          {template.categories.map((category) => (
            <li key={category} className="rounded-md border border-stone-400 px-2.5 py-0.5 text-sm text-stone-700">
              {category}
            </li>
          ))}
          {template.field ? (
            <li className="rounded-md bg-stone-200 px-2.5 py-0.5 text-sm text-stone-800">{template.field}</li>
          ) : null}
        </ul>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-stone-600">
          <span className="mr-1.5 inline-block rounded-full bg-stone-900 px-3 py-0.5 text-sm font-medium text-white">
            {packageLabel(template.package.name)}
          </span>{' '}
          {template.package.note.en}
        </p>
        <p className="mt-4 leading-relaxed text-stone-600">{template.description}</p>
        <ul className="mt-6 space-y-2.5">
          {template.features.map((feature) => (
            <li key={feature} className="flex gap-3 text-[0.95rem] text-stone-700">
              <svg viewBox="0 0 16 16" className="mt-1 h-4 w-4 shrink-0 text-stone-900" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="m3 8.5 3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {feature}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-stone-500">
          <span className="flex items-center gap-1.5">
            {template.swatches.map((hex) => (
              <span
                key={hex}
                className="h-5 w-5 rounded-full border border-stone-900/10"
                style={{ background: hex }}
                title={hex}
              />
            ))}
            <span className="sr-only">Palette: {template.swatches.join(', ')}</span>
          </span>
          <span>{template.fonts}</span>
          <span>{template.pages.length} pages</span>
        </div>
        <Link
          href={`/${template.slug}`}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-[0.95rem] font-medium text-white transition hover:bg-stone-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
        >
          View {template.name}
          <span aria-hidden>→</span>
        </Link>
      </div>
    </article>
  );
}
