import Link from 'next/link';

export const metadata = { title: 'Page not found' };

/** Shown for any URL that no template claims. */
export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-stone-50 px-6 text-center font-[system-ui,sans-serif] text-stone-900">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500">404</p>
      <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">This page doesn&apos;t exist.</h1>
      <p className="mt-3 max-w-md text-stone-600">
        It may have moved when the templates got their own addresses.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-stone-700"
      >
        See all templates
      </Link>
    </main>
  );
}
