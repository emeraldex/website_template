import { estatesPage } from '@/templates/tiga-tangkai/data/copy';
import { pageMeta } from '@/templates/tiga-tangkai/lib/metadata';
import { EstatesPage } from '@/templates/tiga-tangkai/pages/Estates';

export const metadata = pageMeta('/estates', 'en', estatesPage.title, estatesPage.intro);

export default function Page() {
  return <EstatesPage lang="en" />;
}
