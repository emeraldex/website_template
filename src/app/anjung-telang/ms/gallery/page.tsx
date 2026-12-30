import { galleryCopy } from '@/templates/anjung-telang/data/copy';
import { pageMeta } from '@/templates/anjung-telang/lib/metadata';
import { GalleryPage } from '@/templates/anjung-telang/pages/GalleryPage';

export const metadata = pageMeta('/gallery', 'ms', { en: 'Gallery', ms: 'Galeri' }, galleryCopy.intro);

export default function Page() {
  return <GalleryPage lang="ms" />;
}
