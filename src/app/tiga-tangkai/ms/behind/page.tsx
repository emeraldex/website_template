import { behind } from '@/templates/tiga-tangkai/data/behind';
import { pageMeta } from '@/templates/tiga-tangkai/lib/metadata';
import { BehindPage } from '@/templates/tiga-tangkai/pages/Behind';

export const metadata = pageMeta('/behind', 'ms', behind.title, behind.intro);

export default function Page() {
  return <BehindPage lang="ms" />;
}
