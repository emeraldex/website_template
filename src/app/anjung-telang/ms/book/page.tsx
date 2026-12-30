import { book } from '@/templates/anjung-telang/data/copy';
import { pageMeta } from '@/templates/anjung-telang/lib/metadata';
import { BookPage } from '@/templates/anjung-telang/pages/Book';

export const metadata = pageMeta('/book', 'ms', { en: 'Book a table', ms: 'Tempah meja' }, book.intro);

export default function Page() {
  return <BookPage lang="ms" />;
}
