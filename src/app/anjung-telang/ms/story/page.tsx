import { story } from '@/templates/anjung-telang/data/copy';
import { pageMeta } from '@/templates/anjung-telang/lib/metadata';
import { StoryPage } from '@/templates/anjung-telang/pages/Story';

export const metadata = pageMeta('/story', 'ms', { en: 'Story', ms: 'Kisah' }, story.lead);

export default function Page() {
  return <StoryPage lang="ms" />;
}
