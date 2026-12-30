'use client';

import type { AnchorHTMLAttributes } from 'react';
import { record, type Goal } from '@/templates/anjung-telang/lib/goals';

/** An outside link that counts towards one of the goals agreed with the client. */
export function GoalLink({ goal, ...props }: { goal: Goal } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a {...props} onClick={() => record(goal)} />;
}
