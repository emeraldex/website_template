import { careersPage } from '@/templates/tiga-tangkai/data/copy';
import { pageMeta } from '@/templates/tiga-tangkai/lib/metadata';
import { CareersPage } from '@/templates/tiga-tangkai/pages/Careers';

export const metadata = pageMeta('/careers', 'en', careersPage.title, careersPage.intro);

export default function Page() {
  return <CareersPage lang="en" />;
}
