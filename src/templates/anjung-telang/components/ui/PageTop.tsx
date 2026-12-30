import type { Bi, Lang } from '@/templates/anjung-telang/lib/i18n';

/** The opening of an inner page: one plain statement and one sentence under it. */
export function PageTop({ title, intro, lang, children }: { title: Bi; intro: Bi; lang: Lang; children?: React.ReactNode }) {
  return (
    <div className="at-shell pb-10 pt-16 sm:pt-20 lg:pb-14 lg:pt-24">
      <h1 className="at-h1 max-w-[15em]">{title[lang]}</h1>
      <p className="at-lead mt-6">{intro[lang]}</p>
      {children}
    </div>
  );
}
