import { site } from '@/templates/tiga-tangkai/data/site';
import { pageMeta } from '@/templates/tiga-tangkai/lib/metadata';
import { Home } from '@/templates/tiga-tangkai/pages/Home';

export const metadata = pageMeta('/', 'en', null, site.description);

export default function Page() {
  return <Home lang="en" />;
}
