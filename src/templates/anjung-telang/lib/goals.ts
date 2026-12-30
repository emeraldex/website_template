/**
 * What the cafe agreed to measure in its first three months. Each goal is
 * counted in this browser tab only, and nothing is sent anywhere. For a real
 * client, forward `record` to the analytics tool they choose.
 */
export const goals = ['table', 'gathering', 'directions', 'call', 'calendar'] as const;
export type Goal = (typeof goals)[number];

const KEY = 'anjung-telang-goals';
export const GOAL_EVENT = 'anjung-telang:goal';

export function readGoals(): Partial<Record<Goal, number>> {
  try {
    const saved: unknown = JSON.parse(window.sessionStorage.getItem(KEY) ?? '{}');
    return saved && typeof saved === 'object' ? (saved as Partial<Record<Goal, number>>) : {};
  } catch {
    return {};
  }
}

export function record(goal: Goal) {
  try {
    const counts = readGoals();
    counts[goal] = (counts[goal] ?? 0) + 1;
    window.sessionStorage.setItem(KEY, JSON.stringify(counts));
    window.dispatchEvent(new CustomEvent(GOAL_EVENT, { detail: goal }));
  } catch {
    // Private windows can refuse storage. Counting is never worth breaking a page for.
  }
}
