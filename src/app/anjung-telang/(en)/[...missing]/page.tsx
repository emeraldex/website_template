import { notFound } from 'next/navigation';

/** Any address the site does not have gets the site's own not-found page, in the right language. */
export default function UnknownPage() {
  notFound();
}
