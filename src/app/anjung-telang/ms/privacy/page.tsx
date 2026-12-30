import { privacyIntro, privacyTitle } from '@/templates/anjung-telang/data/privacy';
import { pageMeta } from '@/templates/anjung-telang/lib/metadata';
import { PrivacyPage } from '@/templates/anjung-telang/pages/Privacy';

export const metadata = pageMeta('/privacy', 'ms', privacyTitle, privacyIntro);

export default function Page() {
  return <PrivacyPage lang="ms" />;
}
