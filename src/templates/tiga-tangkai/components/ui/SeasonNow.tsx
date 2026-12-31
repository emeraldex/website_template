'use client';

import { useEffect, useState } from 'react';
import type { CropId } from '@/templates/tiga-tangkai/components/grain/shapes';
import { buyLine, monthNow, phaseAt, phaseNames } from '@/templates/tiga-tangkai/data/calendar';
import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';

/** What this crop is doing this month, in Malaysia's time. Blank until the browser knows the date. */
export function SeasonNow({ crop, lang }: { crop: CropId; lang: Lang }) {
  const [month, setMonth] = useState<number | null>(null);
  useEffect(() => setMonth(monthNow()), []);
  return (
    <p className="min-h-[1.6em]">
      {month === null ? '' : `${phaseNames[phaseAt(crop, month)][lang]}. ${buyLine(crop, month, lang)}`}
    </p>
  );
}
