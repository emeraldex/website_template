import { askPage } from '@/templates/tiga-tangkai/data/copy';
import { pageMeta } from '@/templates/tiga-tangkai/lib/metadata';
import { EnquirePage } from '@/templates/tiga-tangkai/pages/Enquire';

export const metadata = pageMeta('/enquire', 'en', askPage.title, askPage.intro);

export default function Page() {
  return <EnquirePage lang="en" />;
}
