import { Gallery } from '@/templates/anjung-telang/components/gallery/Gallery';
import { PageTop } from '@/templates/anjung-telang/components/ui/PageTop';
import { galleryCopy } from '@/templates/anjung-telang/data/copy';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';

export function GalleryPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageTop title={galleryCopy.title} intro={galleryCopy.intro} lang={lang} />
      <Gallery lang={lang} />
    </>
  );
}
