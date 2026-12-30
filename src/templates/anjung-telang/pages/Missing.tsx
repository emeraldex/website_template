import Link from 'next/link';
import { missing } from '@/templates/anjung-telang/data/copy';
import { route } from '@/templates/anjung-telang/data/site';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';

export function Missing({ lang }: { lang: Lang }) {
  return (
    <div className="at-shell min-h-[60vh] py-24">
      <h1 className="at-h1">{missing.title[lang]}</h1>
      <p className="at-lead mt-6">{missing.text[lang]}</p>
      <Link href={route('/', lang)} className="at-btn mt-9">
        {missing.back[lang]}
      </Link>
    </div>
  );
}
