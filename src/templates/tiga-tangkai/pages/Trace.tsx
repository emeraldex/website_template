import { TraceLot } from '@/templates/tiga-tangkai/components/forms/TraceLot';
import { PageTop } from '@/templates/tiga-tangkai/components/ui/PageTop';
import { tracePage } from '@/templates/tiga-tangkai/data/copy';
import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';

export function TracePage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageTop title={tracePage.title} intro={tracePage.intro} lang={lang} crop="jagung" className="!pb-12 lg:!pb-14" />
      <TraceLot lang={lang} />
    </>
  );
}
