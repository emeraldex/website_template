import Link from 'next/link';
import { route } from '@/templates/sunny-side/data/site';
import { EggMark, Sticker } from '@/templates/sunny-side/components/ui/bits';

export const metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <div className="ss-shell flex min-h-[75dvh] flex-col items-center justify-center pb-16 pt-32 text-center">
      <span className="ss-wobble grid h-28 w-28 place-items-center rounded-full border-[3px] border-ink bg-secondary shadow-[5px_5px_0_rgb(var(--ink))]">
        <EggMark className="h-20 w-20" />
      </span>
      <Sticker tone="coral" rotate={-4} className="mt-8">
        404
      </Sticker>
      <h1 className="mt-4 text-5xl sm:text-6xl">Oops, this page got scrambled.</h1>
      <p className="mt-4 max-w-md text-lg text-ink-soft">
        It moved, or it never existed. The pancakes are still where you left them, though.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href={route('/')} className="ss-btn ss-btn-ink">
          Back home
        </Link>
        <Link href={route('/menu')} className="ss-btn ss-btn-paper">
          See the menu
        </Link>
      </div>
    </div>
  );
}
