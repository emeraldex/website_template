'use client';

import { useCallback, useState } from 'react';
import { AskForm } from '@/templates/tiga-tangkai/components/forms/AskForm';
import type { CropId } from '@/templates/tiga-tangkai/components/grain/shapes';
import { GoalLink } from '@/templates/tiga-tangkai/components/ui/GoalLink';
import { PageTop } from '@/templates/tiga-tangkai/components/ui/PageTop';
import { Pic } from '@/templates/tiga-tangkai/components/ui/Pic';
import { askPage as t } from '@/templates/tiga-tangkai/data/copy';
import { cropById } from '@/templates/tiga-tangkai/data/crops';
import { fullAddress, site } from '@/templates/tiga-tangkai/data/site';
import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';

/** The page wears the colour of whichever crop is being asked for. */
export function EnquirePage({ lang }: { lang: Lang }) {
  const [crop, setCrop] = useState<CropId>('padi');
  const onCrop = useCallback((id: string) => setCrop(cropById(id)?.id ?? 'padi'), []);
  return (
    <>
      <PageTop title={t.title} intro={t.intro} lang={lang} crop={crop} className="!pb-12 lg:!pb-14" />
      <div className="tt-shell grid gap-x-20 gap-y-14 py-14 lg:grid-cols-[7fr_4fr] lg:py-20">
        <AskForm lang={lang} onCrop={onCrop} />
        <aside className="space-y-12" data-crop={crop}>
          <div className="tt-ground hidden overflow-hidden rounded-md lg:block">
            <Pic name={`sack-${crop}`} alt="" sizes="380px" fit="contain" className="aspect-[9/10]" />
          </div>
          <div>
            <h2 className="tt-h3">{t.nextTitle[lang]}</h2>
            <ol className="mt-3">
              {t.next.map((step, i) => (
                <li key={step.en} className="tt-rule grid grid-cols-[2rem_1fr] border-t py-3">
                  <span className="font-serif text-[1.2rem] font-bold leading-snug">{i + 1}</span>
                  {step[lang]}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="tt-h3">{t.officeTitle[lang]}</h2>
            <p className="mt-3">{site.hours[lang]}</p>
            <p className="mt-2">
              <GoalLink goal="call" href={site.contact.phone.href} className="tt-link inline-block py-1">
                {site.contact.phone.display}
              </GoalLink>
              <br />
              <GoalLink goal="email" href={`mailto:${site.contact.email}`} className="tt-link inline-block py-1">
                {site.contact.email}
              </GoalLink>
            </p>
            <p className="mt-2">{fullAddress}</p>
          </div>
        </aside>
      </div>
    </>
  );
}
