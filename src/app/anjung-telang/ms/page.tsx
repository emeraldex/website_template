import { site } from '@/templates/anjung-telang/data/site';
import { pageMeta } from '@/templates/anjung-telang/lib/metadata';
import { Home } from '@/templates/anjung-telang/pages/Home';

export const metadata = pageMeta('/', 'ms', null, site.description);

export default function Page() {
  return <Home lang="ms" />;
}
