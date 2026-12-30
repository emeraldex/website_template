import { common } from '@/templates/anjung-telang/data/copy';
import { Footer } from '@/templates/anjung-telang/components/layout/Footer';
import { Header } from '@/templates/anjung-telang/components/layout/Header';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';
import { cafeSchema, JsonLd } from '@/templates/anjung-telang/lib/schema';

/** Header, footer and page language. Each language's layout.tsx renders one of these. */
export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <div lang={lang}>
      <a href="#main" className="at-btn sr-only focus:not-sr-only focus:!fixed focus:left-4 focus:top-4 focus:z-[90]">
        {common.skip[lang]}
      </a>
      <Header lang={lang} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer lang={lang} />
      <JsonLd data={cafeSchema(lang)} />
    </div>
  );
}
