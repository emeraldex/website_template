import { journalCopy } from '@/templates/anjung-telang/data/copy';
import { pageMeta } from '@/templates/anjung-telang/lib/metadata';
import { JournalPage } from '@/templates/anjung-telang/pages/Journal';

export const metadata = pageMeta('/journal', 'ms', { en: 'Journal', ms: 'Jurnal' }, journalCopy.intro);

export default function Page() {
  return <JournalPage lang="ms" />;
}
