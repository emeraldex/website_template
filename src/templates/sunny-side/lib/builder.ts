import {
  MAX_SAUCES,
  MAX_TOPPINGS,
  bases,
  defaultStack,
  extraSauce,
  sauces,
  sides,
  stackPricing,
  toppings,
} from '@/templates/sunny-side/data/builder';
import { site } from '@/templates/sunny-side/data/site';
import { formatPrice } from '@/templates/sunny-side/lib/format';

/**
 * Price maths and rules for the build-your-own stack. Prices are summed in
 * whole sen (cents) so a stack never costs RM 27.499999.
 */

export type Stack = {
  base: string;
  height: number;
  toppings: string[];
  sauces: string[];
  side: string;
};

export type PriceLine = { label: string; cents: number; note?: string };

const cents = (dollars: number) => Math.round(dollars * 100);

export const freshStack = (): Stack => ({
  ...defaultStack,
  toppings: [...defaultStack.toppings],
  sauces: [...defaultStack.sauces],
});

export const clampHeight = (height: number) =>
  Math.min(stackPricing.maxHeight, Math.max(stackPricing.minHeight, Math.round(height)));

/** Add or remove an id from a multi-select list, refusing to go past `max`. */
export function toggleLimited(list: readonly string[], id: string, max: number): string[] {
  if (list.includes(id)) return list.filter((x) => x !== id);
  if (list.length >= max) return [...list];
  return [...list, id];
}

export const toggleTopping = (stack: Stack, id: string): Stack => ({
  ...stack,
  toppings: toggleLimited(stack.toppings, id, MAX_TOPPINGS),
});

export const toggleSauce = (stack: Stack, id: string): Stack => ({
  ...stack,
  sauces: toggleLimited(stack.sauces, id, MAX_SAUCES),
});

/** Itemised price lines, in the order they appear on the receipt. */
export function priceLines(stack: Stack): PriceLine[] {
  const base = bases.find((b) => b.id === stack.base) ?? bases[0];
  const height = clampHeight(stack.height);
  const lines: PriceLine[] = [
    {
      label: `${height}-pancake stack`,
      cents: cents(stackPricing.basePrice + (height - stackPricing.minHeight) * stackPricing.extraPancake),
    },
  ];
  if (base.surcharge > 0) lines.push({ label: `${base.name} batter`, cents: cents(base.surcharge) });

  for (const id of stack.toppings.slice(0, MAX_TOPPINGS)) {
    const topping = toppings.find((t) => t.id === id);
    if (topping) lines.push({ label: topping.name, cents: cents(topping.price) });
  }

  stack.sauces.slice(0, MAX_SAUCES).forEach((id, index) => {
    const sauce = sauces.find((s) => s.id === id);
    if (!sauce) return;
    lines.push(
      index === 0
        ? { label: sauce.name, cents: 0, note: 'included' }
        : { label: `${sauce.name} (extra sauce)`, cents: cents(extraSauce) },
    );
  });

  const side = sides.find((s) => s.id === stack.side);
  if (side && side.kind !== 'none') lines.push({ label: `Side: ${side.name}`, cents: cents(side.price) });
  return lines;
}

export function totalCents(stack: Stack) {
  return priceLines(stack).reduce((sum, line) => sum + line.cents, 0);
}

/** A plain-text summary to paste into a group chat. */
export function stackSummary(stack: Stack) {
  const base = bases.find((b) => b.id === stack.base) ?? bases[0];
  const names = (ids: string[], list: { id: string; name: string }[]) =>
    ids.map((id) => list.find((x) => x.id === id)?.name).filter(Boolean).join(', ') || 'none';
  const side = sides.find((s) => s.id === stack.side);
  return [
    `My ${site.shortName} stack 🥞`,
    `• ${clampHeight(stack.height)} × ${base.name} pancakes`,
    `• Toppings: ${names(stack.toppings, toppings)}`,
    `• Sauces: ${names(stack.sauces, sauces)}`,
    `• Side: ${side && side.kind !== 'none' ? side.name : 'none'}`,
    `Total: ${formatPrice(totalCents(stack) / 100)}`,
  ].join('\n');
}

/** "RM 22.00", the price of the smallest plain stack, for teasers. */
export const startingPrice = () => formatPrice(stackPricing.basePrice);
