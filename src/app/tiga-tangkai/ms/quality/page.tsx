import { qualityPage } from '@/templates/tiga-tangkai/data/copy';
import { pageMeta } from '@/templates/tiga-tangkai/lib/metadata';
import { QualityPage } from '@/templates/tiga-tangkai/pages/Quality';

export const metadata = pageMeta('/quality', 'ms', qualityPage.title, qualityPage.intro);

export default function Page() {
  return <QualityPage lang="ms" />;
}
