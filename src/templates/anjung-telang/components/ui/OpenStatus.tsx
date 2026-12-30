'use client';

import { week } from '@/templates/anjung-telang/data/hours';
import type { Lang } from '@/templates/anjung-telang/lib/i18n';
import { describeStatus, statusAt } from '@/templates/anjung-telang/lib/time';
import { useCafeNow } from '@/templates/anjung-telang/lib/useCafeNow';

/** "Open now, until 10pm", on the cafe's clock. Holds its space until the time is known. */
export function OpenStatus({ lang, className }: { lang: Lang; className?: string }) {
  const now = useCafeNow();
  return <span className={className}>{now ? describeStatus(statusAt(now, week), lang, week) : '\u00A0'}</span>;
}
