import Link from 'next/link';
import { GoalCounts } from '@/templates/anjung-telang/components/ui/GoalCounts';
import { PageTop } from '@/templates/anjung-telang/components/ui/PageTop';
import { behind, promises, sitemapNotes } from '@/templates/anjung-telang/data/behind';
import { route } from '@/templates/anjung-telang/data/site';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';

export function BehindPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageTop title={behind.title} intro={behind.intro} lang={lang} />

      <section className="at-shell pb-20">
        <h2 className="at-h2">{behind.planTitle[lang]}</h2>
        <ul className="mt-8 grid gap-x-14 md:grid-cols-2">
          {promises.map((item) => (
            <li key={item.path} className="at-rule border-t py-6">
              <h3 className="at-h3">
                <Link href={route(item.path, lang)} className="at-link">
                  {item.title[lang]}
                </Link>
              </h3>
              <p className="mt-2 max-w-md">{item.text[lang]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-canvas-deep">
        <div className="at-shell grid gap-x-16 gap-y-12 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
          <div>
            <h2 className="at-h2">{behind.agreeTitle[lang]}</h2>
            <h3 className="at-h3 mt-8">{behind.sitemap[lang]}</h3>
            <p className="mt-2">{behind.sitemapText[lang]}</p>
            <table className="mt-5 w-full max-w-2xl border-collapse text-left">
              <tbody>
                {sitemapNotes.map((page) => (
                  <tr key={page.path} className="at-rule border-b">
                    <th scope="row" className="py-2.5 pr-6 font-semibold">
                      <Link href={route(page.path, lang)} className="hover:text-secondary hover:underline">
                        {page.name[lang]}
                      </Link>
                    </th>
                    <td className="py-2.5">{page.aim[lang]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <h3 className="at-h3 mt-10">{behind.approve[lang]}</h3>
            <p className="mt-2 max-w-xl">{behind.approveText[lang]}</p>
          </div>
          <div>
            <h2 className="at-h2">{behind.measureTitle[lang]}</h2>
            <p className="mb-6 mt-5">{behind.measureText[lang]}</p>
            <GoalCounts lang={lang} />
          </div>
        </div>
      </section>

      <section className="at-shell py-16 lg:py-24">
        <h2 className="at-h2">{behind.simulatedTitle[lang]}</h2>
        <ul className="mt-7 max-w-3xl list-disc space-y-3 pl-5 marker:text-secondary">
          {behind.simulated.map((line) => (
            <li key={line.en}>{line[lang]}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
