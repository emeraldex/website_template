import { ButtonLink } from '@/components/ui/Button';
import { SectionDivider } from '@/components/ui/SectionDivider';
import { TeapotIcon } from '@/components/icons';
import { site } from '@/data/site';

export const metadata = {
  title: 'Nothing brewing here',
};

export default function NotFound() {
  return (
    <div className="shell flex min-h-[70dvh] flex-col items-center justify-center py-32 text-center">
      <TeapotIcon className="h-16 w-16 text-sage-deep" />
      <p className="label mt-8 text-sage-deep">Page not found</p>
      <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">
        We looked on every shelf.
      </h1>
      <p className="mt-5 max-w-md text-ink-soft">
        That page has been cleared away — or perhaps it was never on the trolley. Let us pour you
        something else.
      </p>
      <SectionDivider motif="teacup" className="mt-9 w-full max-w-xs" />
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Back to the {site.brand.kind}</ButtonLink>
        <ButtonLink href="/menu" variant="outline">
          Peek at the menu
        </ButtonLink>
      </div>
    </div>
  );
}
