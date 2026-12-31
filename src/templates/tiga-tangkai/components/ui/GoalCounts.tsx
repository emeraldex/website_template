'use client';

import { useEffect, useState } from 'react';
import { goalNames } from '@/templates/tiga-tangkai/data/behind';
import { GOAL_EVENT, goals, readGoals } from '@/templates/tiga-tangkai/lib/goals';
import type { Lang } from '@/templates/tiga-tangkai/lib/i18n';

/** The visitor's own actions in this tab, to show what counting looks like. */
export function GoalCounts({ lang }: { lang: Lang }) {
  const [counts, setCounts] = useState<ReturnType<typeof readGoals>>({});
  useEffect(() => {
    const read = () => setCounts(readGoals());
    read();
    window.addEventListener(GOAL_EVENT, read);
    return () => window.removeEventListener(GOAL_EVENT, read);
  }, []);
  return (
    <dl>
      {goals.map((goal) => (
        <div key={goal} className="tt-rule flex items-baseline justify-between gap-6 border-b py-3.5">
          <dt>{goalNames[goal][lang]}</dt>
          <dd className="font-serif text-[1.7rem] font-bold leading-none tabular-nums">{counts[goal] ?? 0}</dd>
        </div>
      ))}
    </dl>
  );
}
