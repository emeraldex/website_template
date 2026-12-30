import { galleryCopy } from '@/templates/anjung-telang/data/copy';
import { pageMeta } from '@/templates/anjung-telang/lib/metadata';
import { GalleryPage } from '@/templates/anjung-telang/pages/GalleryPage';

export const metadata = pageMeta('/gallery', 'en', { en: 'Gallery', ms: 'Galeri' }, galleryCopy.intro);

export default function Page() {
  return <GalleryPage lang="en" />;
}
