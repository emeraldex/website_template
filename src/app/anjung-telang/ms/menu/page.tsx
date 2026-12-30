import { menuCopy } from '@/templates/anjung-telang/data/copy';
import { pageMeta } from '@/templates/anjung-telang/lib/metadata';
import { MenuPage } from '@/templates/anjung-telang/pages/Menu';

export const metadata = pageMeta('/menu', 'ms', { en: 'Menu', ms: 'Menu' }, menuCopy.intro);

export default function Page() {
  return <MenuPage lang="ms" />;
}
