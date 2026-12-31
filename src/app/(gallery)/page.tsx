import Link from 'next/link';
import { TemplateBrowser } from '@/templates/gallery/TemplateBrowser';
import { gallery, packagesUrl, templates } from '@/templates/registry';

export default function GalleryPage() {
  return (
    <>
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
        <span className="flex items-center gap-2.5 text-[0.95rem] font-semibold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-stone-900 text-white" aria-hidden>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
              <path d="M3 9.5h18M9 9.5v10" />
            </svg>
          </span>
          {gallery.name}
        </span>
        <span className="hidden text-sm text-stone-500 sm:block">
          {templates.length} templates · Next.js · Tailwind
        </span>
      </header>

      <main>
        <section className="mx-auto w-full max-w-6xl px-5 pb-10 pt-10 sm:px-8 sm:pb-12 sm:pt-16">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500">Website templates for Malaysian businesses</p>
          <h1 className="mt-5 max-w-3xl font-serif text-[2.6rem] leading-[1.05] tracking-tight sm:text-6xl">
            Four cafes and a grain company. Five very different websites.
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
            Each template is labelled with its category and its website package: Hasan, Ihsan or Ahsan.{' '}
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

        <TemplateBrowser />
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
