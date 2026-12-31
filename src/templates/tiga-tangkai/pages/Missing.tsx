import Link from 'next/link';
import { PageTop } from '@/templates/tiga-tangkai/components/ui/PageTop';
import { common, missingPage } from '@/templates/tiga-tangkai/data/copy';
import { askLink, navLinks, route } from '@/templates/tiga-tangkai/data/site';
import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';

export function Missing({ lang }: { lang: Lang }) {
  return (
    <PageTop title={missingPage.title} intro={missingPage.text} lang={lang} crop="lada" className="min-h-[70svh]">
      <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2">
        {[{ path: '/', label: common.home }, ...navLinks.slice(0, 3), askLink].map((link) => (
          <li key={link.path}>
            <Link href={route(link.path, lang)} className="tt-link inline-block py-2">
              {link.label[lang]}
            </Link>
          </li>
        ))}
      </ul>
    </PageTop>
  );
}
