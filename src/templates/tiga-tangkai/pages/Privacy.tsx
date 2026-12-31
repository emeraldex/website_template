import { PageTop } from '@/templates/tiga-tangkai/components/ui/PageTop';
import { privacyIntro, privacySections, privacyTitle } from '@/templates/tiga-tangkai/data/privacy';
import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';

export function PrivacyPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageTop title={privacyTitle} intro={privacyIntro} lang={lang} crop="padi" />
      <dl className="tt-shell py-14 lg:py-20">
        {privacySections.map((section) => (
          <div key={section.title.en} className="tt-rule grid gap-x-10 gap-y-1 border-b py-6 md:grid-cols-[16rem_1fr]">
            <dt className="tt-h3 font-serif font-bold">{section.title[lang]}</dt>
            <dd className="max-w-[40em]">{section.text[lang]}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
