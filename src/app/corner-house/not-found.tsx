import { ButtonLink } from '@/templates/corner-house/components/ui/Button';
import { SectionDivider } from '@/templates/corner-house/components/ui/SectionDivider';
import { CupIcon } from '@/templates/corner-house/components/icons';
import { site, route } from '@/templates/corner-house/data/site';

export const metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <div className="shell flex min-h-[70dvh] flex-col items-center justify-center py-32 text-center">
      <CupIcon className="h-16 w-16 text-secondary-deep" />
      <p className="label mt-8 text-secondary-deep">Page not found</p>
      <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">
        We looked everywhere.
      </h1>
      <p className="mt-5 max-w-md text-ink-soft">
        That page has moved or never existed. Let us point you somewhere
        more useful.
      </p>
      <SectionDivider motif="mug" className="mt-9 w-full max-w-xs" />
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <ButtonLink href={route('/')}>Back to the {site.brand.kind}</ButtonLink>
        <ButtonLink href={route('/menu')} variant="outline">
          Peek at the menu
        </ButtonLink>
      </div>
    </div>
  );
}
