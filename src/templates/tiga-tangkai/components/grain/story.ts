/** Scroll position (0 to 1) to a place in the story: 0 stalk, 1 pile, 2 sack, with a rest at each. */
export function storyAt(p: number) {
  if (p < 0.05) return 0;
  if (p < 0.34) return (p - 0.05) / 0.29;
  if (p < 0.58) return 1;
  if (p < 0.87) return 1 + (p - 0.58) / 0.29;
  return 2;
}
/** Where to scroll to land on each stop. */
export const restAt = [0, 0.46, 0.94] as const;
