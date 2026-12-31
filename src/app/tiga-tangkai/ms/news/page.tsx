import { newsPage } from '@/templates/tiga-tangkai/data/copy';
import { pageMeta } from '@/templates/tiga-tangkai/lib/metadata';
import { NewsPage } from '@/templates/tiga-tangkai/pages/News';

export const metadata = pageMeta('/news', 'ms', newsPage.title, newsPage.intro);

export default function Page() {
  return <NewsPage lang="ms" />;
}
