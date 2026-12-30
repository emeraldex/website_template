import { MenuBook } from '@/templates/anjung-telang/components/menu/MenuBook';
import { PageTop } from '@/templates/anjung-telang/components/ui/PageTop';
import { menuCopy } from '@/templates/anjung-telang/data/copy';
import { halalLabel, site } from '@/templates/anjung-telang/data/site';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';

export function MenuPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageTop title={menuCopy.title} intro={menuCopy.intro} lang={lang} />
      <MenuBook lang={lang} />
      <div className="at-shell pb-20">
        <div className="max-w-3xl space-y-3 bg-canvas-deep p-6 sm:p-9">
          <p>
            <strong>{halalLabel(lang)}.</strong> {site.halal[lang]}
          </p>
          <p>{menuCopy.allergy[lang]}</p>
          <p>{menuCopy.priceNote[lang]}</p>
        </div>
      </div>
    </>
  );
}
