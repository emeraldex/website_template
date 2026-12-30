import { PageTop } from '@/templates/anjung-telang/components/ui/PageTop';
import { privacyIntro, privacySections, privacyTitle } from '@/templates/anjung-telang/data/privacy';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';

export function PrivacyPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageTop title={privacyTitle} intro={privacyIntro} lang={lang} />
      <dl className="at-shell pb-24">
        {privacySections.map((section) => (
          <div key={section.title.en} className="at-rule grid gap-x-16 gap-y-2 border-t py-7 lg:grid-cols-[4fr_7fr]">
            <dt className="at-h3 font-serif font-bold tracking-tight">{section.title[lang]}</dt>
            <dd className="max-w-2xl">{section.text[lang]}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
