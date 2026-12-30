import { BookTable } from '@/templates/anjung-telang/components/forms/BookTable';
import { PageTop } from '@/templates/anjung-telang/components/ui/PageTop';
import { book } from '@/templates/anjung-telang/data/copy';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';

export function BookPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageTop title={book.title} intro={book.intro} lang={lang} />
      <BookTable lang={lang} />
    </>
  );
}
