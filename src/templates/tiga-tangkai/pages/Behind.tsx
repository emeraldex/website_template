import Link from 'next/link';
import { GoalCounts } from '@/templates/tiga-tangkai/components/ui/GoalCounts';
import { PageTop } from '@/templates/tiga-tangkai/components/ui/PageTop';
import { behind, promises, sitemapNotes } from '@/templates/tiga-tangkai/data/behind';
import { route } from '@/templates/tiga-tangkai/data/site';
import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';

export function BehindPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageTop title={behind.title} intro={behind.intro} lang={lang} crop="padi" />
      <section className="tt-shell py-16 lg:py-24">
        <h2 className="tt-h2">{behind.planTitle[lang]}</h2>
        <ul className="mt-8 grid gap-x-14 md:grid-cols-2">
          {promises.map((item) => (
            <li key={item.path} className="tt-rule border-t py-6">
              <h3 className="tt-h3">
                <Link href={route(item.path, lang)} className="tt-link">
                  {item.title[lang]}
                </Link>
              </h3>
              <p className="mt-2 max-w-md">{item.text[lang]}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-canvas-deep">
        <div className="tt-shell grid gap-x-16 gap-y-12 py-16 lg:grid-cols-[7fr_5fr] lg:py-24">
          <div>
            <h2 className="tt-h2">{behind.sitemap[lang]}</h2>
            <p className="mt-4">{behind.sitemapText[lang]}</p>
            <table className="mt-5 w-full max-w-2xl border-collapse text-left">
              <tbody>
                {sitemapNotes.map((page) => (
                  <tr key={page.path} className="tt-rule border-b">
                    <th scope="row" className="py-2.5 pr-6 font-semibold">
                      <Link href={route(page.path, lang)} className="underline-offset-4 hover:underline">
                        {page.name[lang]}
                      </Link>
                    </th>
                    <td className="py-2.5">{page.aim[lang]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h2 className="tt-h2">{behind.measureTitle[lang]}</h2>
            <p className="mb-6 mt-4">{behind.measureText[lang]}</p>
            <GoalCounts lang={lang} />
          </div>
        </div>
      </section>
      <section className="tt-shell py-16 lg:py-24">
        <h2 className="tt-h2">{behind.sampleTitle[lang]}</h2>
        <ul className="mt-7 max-w-3xl list-disc space-y-3 pl-5">
          {behind.samples.map((line) => (
            <li key={line.en}>{line[lang]}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
