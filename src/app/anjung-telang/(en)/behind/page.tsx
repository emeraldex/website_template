import { behind } from '@/templates/anjung-telang/data/behind';
import { pageMeta } from '@/templates/anjung-telang/lib/metadata';
import { BehindPage } from '@/templates/anjung-telang/pages/Behind';

export const metadata = pageMeta('/behind', 'en', { en: 'What this demo shows', ms: 'Apa yang demo ini tunjuk' }, behind.intro);

export default function Page() {
  return <BehindPage lang="en" />;
}
