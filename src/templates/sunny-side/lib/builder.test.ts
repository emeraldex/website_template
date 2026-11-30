import { describe, expect, it } from 'vitest';
import { MAX_SAUCES, MAX_TOPPINGS, toppings } from '@/templates/sunny-side/data/builder';
import {
  clampHeight,
  freshStack,
  priceLines,
  stackSummary,
  toggleSauce,
  toggleTopping,
  totalCents,
  type Stack,
} from '@/templates/sunny-side/lib/builder';

const plain: Stack = { base: 'buttermilk', height: 2, toppings: [], sauces: [], side: 'none' };

describe('stack price', () => {
  it('starts at the base price for a plain two-stack', () => {
    expect(totalCents(plain)).toBe(2200);
    expect(priceLines(plain)).toEqual([{ label: '2-pancake stack', cents: 2200 }]);
  });

  it('adds RM 3 per extra pancake', () => {
    expect(totalCents({ ...plain, height: 5 })).toBe(3100);
  });

  it('adds the batter surcharge as its own line', () => {
    const lines = priceLines({ ...plain, base: 'matcha' });
    expect(lines[1]).toEqual({ label: 'Matcha batter', cents: 250 });
    expect(totalCents({ ...plain, base: 'matcha' })).toBe(2450);
  });

  it('includes the first sauce and charges for the second', () => {
    const stack = { ...plain, sauces: ['maple', 'berry'] };
    expect(priceLines(stack).slice(1)).toEqual([
      { label: 'Maple syrup', cents: 0, note: 'included' },
      { label: 'Berry coulis (extra sauce)', cents: 200 },
    ]);
    expect(totalCents(stack)).toBe(2400);
  });

  it('adds toppings and the side without floating-point drift', () => {
    const stack: Stack = {
      base: 'red-velvet',
      height: 4,
      toppings: ['berries', 'banana', 'sprinkles', 'beef-bacon'],
      sauces: ['caramel'],
      side: 'iced-latte',
    };
    // 22 + 2×3 + 2.5 + (4.5 + 2.5 + 2 + 7.5) + 0 + 8 = 55
    expect(totalCents(stack)).toBe(5500);
  });

  it('ignores unknown ids and clamps the height', () => {
    expect(totalCents({ ...plain, toppings: ['nope'], height: 9 })).toBe(3100);
    expect(clampHeight(1)).toBe(2);
    expect(clampHeight(7)).toBe(5);
  });

  it('never charges for more than the allowed toppings, even if the list is too long', () => {
    const all = toppings.map((t) => t.id);
    const lines = priceLines({ ...plain, toppings: all });
    expect(lines).toHaveLength(1 + MAX_TOPPINGS);
  });
});

describe('limits', () => {
  it(`stops at ${MAX_TOPPINGS} toppings`, () => {
    let stack = { ...plain };
    for (const t of toppings) stack = toggleTopping(stack, t.id);
    expect(stack.toppings).toHaveLength(MAX_TOPPINGS);
    // Removing one frees a spot.
    stack = toggleTopping(stack, stack.toppings[0]);
    expect(stack.toppings).toHaveLength(MAX_TOPPINGS - 1);
  });

  it(`stops at ${MAX_SAUCES} sauces`, () => {
    let stack = { ...plain };
    for (const id of ['maple', 'fudge', 'caramel']) stack = toggleSauce(stack, id);
    expect(stack.sauces).toEqual(['maple', 'fudge']);
  });
});

describe('summary', () => {
  it('lists every choice and the total', () => {
    const text = stackSummary(freshStack());
    expect(text).toContain('3 × Classic buttermilk pancakes');
    expect(text).toContain('Toppings: Mixed berries, Whipped cream');
    expect(text).toContain('Sauces: Maple syrup');
    expect(text).toContain('Side: none');
    // 22 + 3 + 4.5 + 3 = 32.50; en-MY writes "RM" then a non-breaking space.
    expect(text).toContain('Total: RM\u00a032.50');
  });

  it('gives each fresh stack its own arrays', () => {
    const a = freshStack();
    a.toppings.push('egg');
    expect(freshStack().toppings).not.toContain('egg');
  });
});
