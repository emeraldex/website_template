import { visit } from '@/templates/anjung-telang/data/copy';
import { pageMeta } from '@/templates/anjung-telang/lib/metadata';
import { VisitPage } from '@/templates/anjung-telang/pages/Visit';

export const metadata = pageMeta('/visit', 'ms', { en: 'Visit', ms: 'Lawati' }, visit.intro);

export default function Page() {
  return <VisitPage lang="ms" />;
}
