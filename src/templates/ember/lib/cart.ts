import { optionGroups, type MenuItem, type OptionGroupId } from '@/templates/ember/data/menu';
import { grindOptions, type Bean, type BagSize, type GrindId } from '@/templates/ember/data/beans';

/**
 * Cart maths, kept pure so it can be unit tested. Everything is integer cents.
 */

/** What the drink builder has chosen: one id per `single` group, a list per `multi` group. */
export type Selection = Partial<Record<OptionGroupId, string | string[]>>;

export type CartLine = {
  /** Identical configurations share a key, so adding one again bumps the quantity. */
  key: string;
  kind: 'drink' | 'beans';
  refId: string;
  name: string;
  /** Human-readable options, e.g. ["Large · 12oz", "Oat", "Extra shot"]. */
  details: string[];
  unitPrice: number;
  qty: number;
};

export const MAX_QTY = 20;

/** The builder's starting point: each single-choice group on its default. */
export function defaultSelection(item: MenuItem): Selection {
  const selection: Selection = {};
  for (const id of item.options) {
    const group = optionGroups[id];
    selection[id] = group.type === 'single' ? group.defaultChoice ?? group.choices[0].id : [];
  }
  return selection;
}

/** The chosen choices for an item, in builder order, ignoring anything it doesn't offer. */
function chosen(item: MenuItem, selection: Selection) {
  return item.options.flatMap((id) => {
    const group = optionGroups[id];
    const raw = selection[id];
    const ids = group.type === 'single'
      ? [typeof raw === 'string' ? raw : group.defaultChoice ?? group.choices[0].id]
      : Array.isArray(raw) ? raw : [];
    // Keep the group's own order so equal selections produce equal keys.
    return group.choices.filter((choice) => ids.includes(choice.id)).map((choice) => ({ group: id, choice }));
  });
}

export function drinkUnitPrice(item: MenuItem, selection: Selection) {
  return chosen(item, selection).reduce((sum, { choice }) => sum + choice.delta, item.price);
}

export function drinkLine(item: MenuItem, selection: Selection, qty = 1): CartLine {
  const picks = chosen(item, selection);
  return {
    key: ['drink', item.id, ...picks.map(({ group, choice }) => `${group}=${choice.id}`)].join('|'),
    kind: 'drink',
    refId: item.id,
    name: item.name,
    // Hide the defaults that go without saying ("Regular", "Full cream", "Hot").
    details: picks
      .filter(({ group, choice }) => optionGroups[group].type === 'multi' || choice.id !== optionGroups[group].defaultChoice || group === 'origin')
      .map(({ choice }) => choice.label),
    unitPrice: drinkUnitPrice(item, selection),
    qty: clampQty(qty),
  };
}

export function beanLine(bean: Bean, size: BagSize, grind: GrindId, qty = 1): CartLine {
  const grindLabel = grindOptions.find((g) => g.id === grind)?.label ?? grind;
  return {
    key: ['beans', bean.id, size, grind].join('|'),
    kind: 'beans',
    refId: bean.id,
    name: `${bean.name} beans`,
    details: [size, grindLabel],
    unitPrice: bean.prices[size],
    qty: clampQty(qty),
  };
}

export function clampQty(qty: number) {
  return Math.min(MAX_QTY, Math.max(1, Math.round(qty)));
}

export type CartAction =
  | { type: 'add'; line: CartLine }
  | { type: 'setQty'; key: string; qty: number }
  | { type: 'remove'; key: string }
  | { type: 'clear' }
  | { type: 'replace'; lines: CartLine[] };

export function cartReducer(lines: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case 'add': {
      const existing = lines.find((line) => line.key === action.line.key);
      if (existing) {
        return lines.map((line) =>
          line.key === action.line.key ? { ...line, qty: clampQty(line.qty + action.line.qty) } : line,
        );
      }
      return [...lines, action.line];
    }
    case 'setQty':
      if (action.qty < 1) return lines.filter((line) => line.key !== action.key);
      return lines.map((line) => (line.key === action.key ? { ...line, qty: clampQty(action.qty) } : line));
    case 'remove':
      return lines.filter((line) => line.key !== action.key);
    case 'clear':
      return [];
    case 'replace':
      return action.lines;
    default:
      return lines;
  }
}

export const lineTotal = (line: CartLine) => line.unitPrice * line.qty;
export const cartSubtotal = (lines: CartLine[]) => lines.reduce((sum, line) => sum + lineTotal(line), 0);
export const cartCount = (lines: CartLine[]) => lines.reduce((sum, line) => sum + line.qty, 0);

/** Validates cart lines read back from localStorage; anything malformed is dropped. */
export function parseStoredCart(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (line): line is CartLine =>
        !!line &&
        typeof line === 'object' &&
        typeof line.key === 'string' &&
        (line.kind === 'drink' || line.kind === 'beans') &&
        typeof line.refId === 'string' &&
        typeof line.name === 'string' &&
        Array.isArray(line.details) &&
        line.details.every((d: unknown) => typeof d === 'string') &&
        Number.isInteger(line.unitPrice) &&
        line.unitPrice >= 0 &&
        Number.isFinite(line.qty),
    )
    .map((line) => ({ ...line, qty: clampQty(line.qty) }));
}

/** A short, human-friendly demo order number like "EM-4821". */
export function orderNumber(random: () => number = Math.random) {
  return `EM-${String(1000 + Math.floor(random() * 9000))}`;
}
