import Image from 'next/image';
import Link from 'next/link';
import { gallery, packageLabel, packagesUrl, templates } from '@/templates/registry';

export default function GalleryPage() {
  return (
    <>
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
        <span className="flex items-center gap-2.5 text-[0.95rem] font-semibold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-stone-900 text-white" aria-hidden>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M5 9h11v4.5A5.5 5.5 0 0 1 10.5 19h0A5.5 5.5 0 0 1 5 13.5V9Z" />
              <path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16" />
              <path d="M9 3.5c.8.8-.4 1.6.4 2.5M12.5 3.5c.8.8-.4 1.6.4 2.5" strokeLinecap="round" />
            </svg>
          </span>
          {gallery.name}
        </span>
        <span className="hidden text-sm text-stone-500 sm:block">
          {templates.length} templates · Next.js · Tailwind
        </span>
      </header>

      <main>
        <section className="mx-auto w-full max-w-6xl px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-16">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500">Website templates for cafes</p>
          <h1 className="mt-5 max-w-3xl font-serif text-[2.6rem] leading-[1.05] tracking-tight sm:text-6xl">
            Four cafes, four very different websites. Pick one.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-600">{gallery.description}</p>
          <nav aria-label="Templates" className="mt-9 flex flex-wrap gap-3">
            {templates.map((template) => (
              <Link
                key={template.slug}
                href={`/${template.slug}`}
                className="group inline-flex items-center gap-3 rounded-full border border-stone-300 bg-white py-2 pl-2 pr-5 text-[0.95rem] font-medium shadow-sm transition hover:-translate-y-0.5 hover:border-stone-900 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
              >
                <span className="flex -space-x-1.5" aria-hidden>
                  {template.swatches.slice(0, 3).map((hex) => (
                    <span key={hex} className="h-6 w-6 rounded-full border-2 border-white" style={{ background: hex }} />
                  ))}
                </span>
                {template.name}
                <span className="text-stone-400 transition group-hover:translate-x-0.5 group-hover:text-stone-900" aria-hidden>
                  →
                </span>
              </Link>
            ))}
          </nav>
          <p className="mt-7 max-w-2xl text-[0.95rem] leading-relaxed text-stone-600">
            Each template shows the website package it belongs to: Hasan, Ihsan or Ahsan.{' '}
            <a
              href={packagesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap font-medium text-stone-900 underline decoration-stone-400 underline-offset-4 hover:decoration-stone-900"
            >
              See what each package includes
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </section>

        <section aria-label="Template details" className="mx-auto w-full max-w-6xl space-y-10 px-5 pb-24 sm:space-y-16 sm:px-8">
          {templates.map((template, index) => (
            <article
              key={template.slug}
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
                  <span className="tabular-nums">0{index + 1}</span> · {template.kind}
                </p>
                <h2 id={`tpl-${template.slug}`} className="mt-3 font-serif text-4xl tracking-tight">
                  {template.name}
                </h2>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-stone-600">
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
          ))}
        </section>
      </main>

      <footer className="border-t border-stone-200">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-stone-500 sm:flex-row sm:justify-between sm:px-8">
          <span>{gallery.name}</span>
          <span>All brands, menus and photos are demo content.</span>
        </div>
      </footer>
    </>
  );
}
