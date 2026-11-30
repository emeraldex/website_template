import Image from 'next/image';
import Link from 'next/link';
import { route } from '@/templates/ember/data/site';

export const metadata = { title: 'Page not found' };

export default function EmberNotFound() {
  return (
    <div className="em-shell grid min-h-[75dvh] items-center gap-10 py-20 lg:grid-cols-2">
      <div>
        <p className="em-label text-primary">Error 404</p>
        <h1 className="mt-4 text-[clamp(4rem,14vw,9rem)] leading-[0.86]">
          Spilt it.
        </h1>
        <p className="mt-6 max-w-md text-lg text-ink-soft">
          That page has gone cold, or never existed. The bar is still open, though.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={route('/')} className="em-btn em-btn-primary">
            Back to Ember
          </Link>
          <Link href={route('/menu')} className="em-btn em-btn-ghost">
            See the board
          </Link>
        </div>
      </div>
      <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden border border-ink/15">
        <Image
          src="/images/ember/latte.svg"
          alt="Illustration: a flat white with rosetta latte art seen from above, on a dark table scattered with beans."
          fill
          sizes="(min-width: 1024px) 28rem, 100vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
