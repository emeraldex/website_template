import type { CropId } from '@/templates/tiga-tangkai/components/grain/shapes';
import type { Bi, Lang } from '@/templates/tiga-tangkai/lib/i18n';
import { cx } from '@/templates/tiga-tangkai/lib/format';

/** The top of an inside page: a ground in one crop's colour, a heading and an intro. */
export function PageTop({ title, intro, lang, crop, children, className }: { title: Bi; intro?: Bi; lang: Lang; crop: CropId; children?: React.ReactNode; className?: string }) {
  return (
    <div data-crop={crop} data-tt-ground className="tt-ground relative overflow-hidden">
      <div className={cx('tt-shell pb-14 pt-32 lg:pb-20 lg:pt-40', className)}>
        <h1 className="tt-h1 max-w-[13em]">{title[lang]}</h1>
        {intro ? <p className="tt-lead mt-6">{intro[lang]}</p> : null}
        {children}
      </div>
    </div>
  );
}
