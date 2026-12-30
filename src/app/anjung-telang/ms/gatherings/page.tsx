import { gather } from '@/templates/anjung-telang/data/copy';
import { pageMeta } from '@/templates/anjung-telang/lib/metadata';
import { GatheringsPage } from '@/templates/anjung-telang/pages/Gatherings';

export const metadata = pageMeta('/gatherings', 'ms', { en: 'Gatherings', ms: 'Majlis' }, gather.intro);

export default function Page() {
  return <GatheringsPage lang="ms" />;
}
