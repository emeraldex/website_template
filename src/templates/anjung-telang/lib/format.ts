/** "RM 14" or "RM 5.50". */
export function price(amount: number) {
  return `RM ${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;
}

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

/** The path of a placeholder picture. Swap to .jpg or .webp once real photos are in. */
export const picture = (name: string) => `/images/anjung-telang/${name}.svg`;
