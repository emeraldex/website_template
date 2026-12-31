import { privacyIntro, privacyTitle } from '@/templates/tiga-tangkai/data/privacy';
import { pageMeta } from '@/templates/tiga-tangkai/lib/metadata';
import { PrivacyPage } from '@/templates/tiga-tangkai/pages/Privacy';

export const metadata = pageMeta('/privacy', 'en', privacyTitle, privacyIntro);

export default function Page() {
  return <PrivacyPage lang="en" />;
}
