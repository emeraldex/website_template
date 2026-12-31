import { GoalLink } from '@/templates/tiga-tangkai/components/ui/GoalLink';
import { PageTop } from '@/templates/tiga-tangkai/components/ui/PageTop';
import { careersPage as t, perks, roles } from '@/templates/tiga-tangkai/data/copy';
import { site } from '@/templates/tiga-tangkai/data/site';
import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';

export function CareersPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageTop title={t.title} intro={t.intro} lang={lang} crop="jagung" />
      <div className="tt-shell grid gap-x-16 gap-y-14 py-16 lg:grid-cols-[7fr_4fr] lg:py-24">
        <section>
          <h2 className="tt-h2">{t.open[lang]}</h2>
          <ul className="mt-8">
            {roles.map((role) => (
              <li key={role.title.en} className="tt-rule border-t py-7">
                <h3 className="font-serif text-[1.6rem] font-bold leading-tight">{role.title[lang]}</h3>
                <p className="mt-1 text-ink-soft">
                  {role.place[lang]}. {role.kind[lang]}.
                </p>
                <p className="mt-3 max-w-[38em]">{role.text[lang]}</p>
              </li>
            ))}
          </ul>
        </section>
        <aside className="space-y-10">
          <div className="tt-seam px-6 pb-7 pt-9">
            <h2 className="tt-h3">{t.apply[lang]}</h2>
            <p className="mt-3">{t.applyText[lang]}</p>
            <GoalLink goal="email" href={`mailto:${site.contact.email}`} className="tt-link mt-3 inline-block py-1.5">
              {site.contact.email}
            </GoalLink>
            <p className="mt-3 font-semibold">{t.demo[lang]}</p>
          </div>
          <div>
            <h2 className="tt-h3">{t.week[lang]}</h2>
            <ul className="mt-3">
              {perks.map((perk) => (
                <li key={perk.en} className="tt-rule border-t py-2.5">
                  {perk[lang]}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
