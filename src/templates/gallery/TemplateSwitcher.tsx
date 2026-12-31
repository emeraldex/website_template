'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { packageLabel, templates } from '@/templates/registry';

/**
 * A small "All templates" pill in the bottom-left corner of every template,
 * so visitors browsing the gallery can get back to the picker and see which
 * website package the template belongs to.
 *
 * Gallery-only: remove it from src/app/layout.tsx when a template is spun out
 * into its own site.
 */
export function TemplateSwitcher() {
  const pathname = usePathname();
  const current = templates.find(
    (template) => pathname === `/${template.slug}` || pathname.startsWith(`/${template.slug}/`),
  );
  if (!current) return null;
  const malay = pathname.startsWith(`/${current.slug}/ms`);

  return (
    <Link
      href="/"
      className="fixed bottom-4 left-4 z-[70] inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-neutral-950/90 px-4 py-2.5 font-[system-ui,sans-serif] text-[0.8rem] font-medium text-white shadow-lg backdrop-blur transition hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M10 3 5 8l5 5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>
        {/* Shorter on phones, clear of the buttons some templates float bottom-right. */}
        <span className="hidden sm:inline">All templates</span>
        <span className="sm:hidden">Templates</span>
      </span>
      <span className="hidden text-white/60 sm:inline">· {current.name}</span>
      <span lang={malay ? 'ms' : undefined}>· {packageLabel(current.package.name, malay ? 'ms' : 'en')}</span>
    </Link>
  );
}
