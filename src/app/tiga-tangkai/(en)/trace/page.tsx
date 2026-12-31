import { tracePage } from '@/templates/tiga-tangkai/data/copy';
import { pageMeta } from '@/templates/tiga-tangkai/lib/metadata';
import { TracePage } from '@/templates/tiga-tangkai/pages/Trace';

export const metadata = pageMeta('/trace', 'en', tracePage.title, tracePage.intro);

export default function Page() {
  return <TracePage lang="en" />;
}
