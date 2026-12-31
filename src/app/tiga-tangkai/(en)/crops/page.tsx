import { cropsPage } from '@/templates/tiga-tangkai/data/copy';
import { pageMeta } from '@/templates/tiga-tangkai/lib/metadata';
import { CropsPage } from '@/templates/tiga-tangkai/pages/Crops';

export const metadata = pageMeta('/crops', 'en', cropsPage.title, cropsPage.intro);

export default function Page() {
  return <CropsPage lang="en" />;
}
