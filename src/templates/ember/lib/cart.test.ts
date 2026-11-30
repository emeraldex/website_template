import { describe, expect, it } from 'vitest';
import { menuItems } from '@/templates/ember/data/menu';
import { getBean } from '@/templates/ember/data/beans';
import {
  MAX_QTY,
  beanLine,
  cartCount,
  cartReducer,
  cartSubtotal,
  defaultSelection,
  drinkLine,
  drinkUnitPrice,
  orderNumber,
  parseStoredCart,
  type CartLine,
} from '@/templates/ember/lib/cart';
import { formatDelta, formatDuration, formatPrice } from '@/templates/ember/lib/format';

const item = (id: string) => {
  const found = menuItems.find((m) => m.id === id);
  if (!found) throw new Error(`no menu item ${id}`);
  return found;
};

describe('drink pricing', () => {
  it('uses the base price with the default options', () => {
    const flatWhite = item('flat-white');
    expect(drinkUnitPrice(flatWhite, defaultSelection(flatWhite))).toBe(1400);
  });

  it('adds size, milk and extras', () => {
    const flatWhite = item('flat-white');
    const price = drinkUnitPrice(flatWhite, { size: 'large', milk: 'oat', extras: ['extra-shot', 'vanilla'] });
    expect(price).toBe(1400 + 200 + 200 + 200 + 200);
  });

  it('takes money off for a small and ignores options the drink does not offer', () => {
    const latte = item('latte');
    expect(drinkUnitPrice(latte, { size: 'small' })).toBe(1300);
    const espresso = item('espresso');
    expect(drinkUnitPrice(espresso, { milk: 'oat', size: 'large' })).toBe(1000);
  });

  it('prices the pour-over by origin', () => {
    const pourOver = item('pour-over');
    expect(drinkUnitPrice(pourOver, { origin: 'nyeri' })).toBe(2000);
  });
});

describe('cart lines', () => {
  it('gives equal configurations the same key, whatever the extras order', () => {
    const latte = item('latte');
    const a = drinkLine(latte, { milk: 'oat', extras: ['vanilla', 'extra-shot'] });
    const b = drinkLine(latte, { milk: 'oat', extras: ['extra-shot', 'vanilla'] });
    expect(a.key).toBe(b.key);
    expect(a.details).toEqual(['Oat', 'Extra shot', 'Vanilla bean syrup']);
  });

  it('describes bean bags by size and grind', () => {
    const bean = getBean('guji')!;
    const line = beanLine(bean, '1kg', 'filter', 2);
    expect(line.unitPrice).toBe(24000);
    expect(line.details).toEqual(['1kg', 'Filter / V60']);
    expect(line.qty).toBe(2);
  });
});

describe('cartReducer', () => {
  const latte = drinkLine(item('latte'), { milk: 'oat' });
  const bag = beanLine(getBean('nyeri')!, '250g', 'whole');

  it('merges repeat adds and totals correctly', () => {
    let lines: CartLine[] = [];
    lines = cartReducer(lines, { type: 'add', line: latte });
    lines = cartReducer(lines, { type: 'add', line: latte });
    lines = cartReducer(lines, { type: 'add', line: bag });
    expect(lines).toHaveLength(2);
    expect(cartCount(lines)).toBe(3);
    expect(cartSubtotal(lines)).toBe(2 * 1600 + 8800);
  });

  it('changes quantities, clamps them, and removes at zero', () => {
    let lines = cartReducer([], { type: 'add', line: latte });
    lines = cartReducer(lines, { type: 'setQty', key: latte.key, qty: 99 });
    expect(lines[0].qty).toBe(MAX_QTY);
    lines = cartReducer(lines, { type: 'setQty', key: latte.key, qty: 0 });
    expect(lines).toEqual([]);
  });

  it('removes a line and clears the cart', () => {
    let lines = cartReducer([latte], { type: 'add', line: bag });
    lines = cartReducer(lines, { type: 'remove', key: latte.key });
    expect(lines.map((l) => l.key)).toEqual([bag.key]);
    expect(cartReducer(lines, { type: 'clear' })).toEqual([]);
  });
});

describe('parseStoredCart', () => {
  it('keeps valid lines and drops junk', () => {
    const latte = drinkLine(item('latte'), {});
    expect(parseStoredCart([latte, { key: 1 }, null, 'x'])).toEqual([latte]);
    expect(parseStoredCart({})).toEqual([]);
    expect(parseStoredCart([{ ...latte, qty: 500 }])[0].qty).toBe(MAX_QTY);
  });
});

describe('formatting', () => {
  it('formats prices, deltas and durations', () => {
    // en-MY formats ringgit as "RM", a no-break space, then the amount.
    expect(formatPrice(1400)).toBe('RM\u00a014.00');
    expect(formatPrice(5)).toBe('RM\u00a00.05');
    expect(formatDelta(200)).toBe('+RM\u00a02.00');
    expect(formatDelta(-100)).toBe('−RM\u00a01.00');
    expect(formatDelta(0)).toBe('');
    expect(formatDuration(95)).toBe('1:35');
  });

  it('makes order numbers in the EM-#### format', () => {
    expect(orderNumber(() => 0)).toBe('EM-1000');
    expect(orderNumber(() => 0.9999)).toBe('EM-9999');
  });
});
