import { companyPage } from '@/templates/tiga-tangkai/data/copy';
import { pageMeta } from '@/templates/tiga-tangkai/lib/metadata';
import { CompanyPage } from '@/templates/tiga-tangkai/pages/Company';

export const metadata = pageMeta('/company', 'ms', companyPage.title, companyPage.intro);

export default function Page() {
  return <CompanyPage lang="ms" />;
}
