'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { templates } from '@/templates/registry';

/**
 * A small "All templates" pill in the bottom-left corner of every template,
 * so visitors browsing the gallery can get back to the picker.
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

  return (
    <Link
      href="/"
      className="fixed bottom-4 left-4 z-[70] inline-flex items-center gap-2 rounded-full border border-white/15 bg-neutral-950/90 px-4 py-2.5 font-[system-ui,sans-serif] text-[0.8rem] font-medium text-white shadow-lg backdrop-blur transition hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M10 3 5 8l5 5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      All templates
      <span className="text-white/50">· {current.name}</span>
    </Link>
  );
}
