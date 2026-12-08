'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { bases, sauces, sides, toppings, type ToppingKind } from '@/templates/sunny-side/data/builder';
import { clampHeight, type Stack } from '@/templates/sunny-side/lib/builder';

/**
 * A live SVG drawing of the stack: the batter colour, the number of pancakes,
 * sauce drips, each topping and the side all redraw as choices change.
 */

const INK = '#2B2D42';
const W = 480;
const H = 440;
const CX = 200; // stack centre
const PLATE_Y = 384;
const PANCAKE_H = 34;
const STEP = 30;

const ink = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const thin = { stroke: INK, strokeWidth: 3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

function Berry({ x, y, r = 9, c = '#5B6CFF' }: { x: number; y: number; r?: number; c?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={c} {...thin} />
      <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.28} fill="#fff" />
    </g>
  );
}

/** One topping drawn around (x, y) on the top pancake. */
function ToppingArt({ kind, x, y }: { kind: ToppingKind; x: number; y: number }) {
  switch (kind) {
    case 'berries':
      return (
        <g>
          <Berry x={x - 14} y={y} />
          <Berry x={x + 6} y={y - 6} c="#FF4F64" />
          <Berry x={x + 16} y={y + 6} />
        </g>
      );
    case 'banana':
      return (
        <g>
          {[-16, 0, 16].map((dx, i) => (
            <g key={dx}>
              <ellipse cx={x + dx} cy={y - (i % 2) * 6} rx={12} ry={7} fill="#FFE58A" {...thin} />
              <ellipse cx={x + dx} cy={y - (i % 2) * 6} rx={4} ry={2} fill="none" stroke="#C98A2E" strokeWidth={2} />
            </g>
          ))}
        </g>
      );
    case 'cream':
      return (
        <path
          d={`M${x - 34} ${y + 4}q-10-22 12-26q-2-20 22-22q20-2 22 18q22 2 18 26q-2 6-10 6h-56q-6 0-8-2Z`}
          fill="#FFFFFF"
          {...ink}
        />
      );
    case 'sprinkles':
      return (
        <g>
          {[
            [-28, 2, '#FF6B57', 20],
            [-14, -6, '#7FDDB8', -30],
            [0, 3, '#C7B5FF', 60],
            [12, -5, '#FFD23F', 10],
            [26, 2, '#8FD3FF', -50],
            [-6, -12, '#FF6B57', 80],
            [20, -12, '#7FDDB8', 30],
          ].map(([dx, dy, c, rot]) => (
            <rect
              key={`${dx}-${dy}`}
              x={x + (dx as number) - 6}
              y={y + (dy as number) - 2}
              width={12}
              height={4.5}
              rx={2}
              fill={c as string}
              stroke={INK}
              strokeWidth={1.2}
              transform={`rotate(${rot} ${x + (dx as number)} ${y + (dy as number)})`}
            />
          ))}
        </g>
      );
    case 'crumb':
      return (
        <g>
          {[
            [-20, 0, 6],
            [-6, -6, 5],
            [8, 2, 7],
            [22, -4, 5],
            [2, -12, 4],
          ].map(([dx, dy, r]) => (
            <rect
              key={`${dx}`}
              x={x + dx - r}
              y={y + dy - r}
              width={r * 2}
              height={r * 2}
              rx={2}
              fill="#C77F3A"
              {...thin}
              strokeWidth={2}
            />
          ))}
        </g>
      );
    case 'coconut':
      return (
        <g>
          {[-22, -8, 6, 20, -2].map((dx, i) => (
            <path
              key={dx}
              d={`M${x + dx - 6} ${y - (i % 2) * 7}q6-6 12 0`}
              fill="none"
              stroke={INK}
              strokeWidth={6}
              strokeLinecap="round"
            />
          ))}
          {[-22, -8, 6, 20, -2].map((dx, i) => (
            <path
              key={`w${dx}`}
              d={`M${x + dx - 6} ${y - (i % 2) * 7}q6-6 12 0`}
              fill="none"
              stroke="#FFF8EC"
              strokeWidth={3}
              strokeLinecap="round"
            />
          ))}
        </g>
      );
    case 'mochi':
      return (
        <g>
          {[-18, 0, 18].map((dx, i) => (
            <g key={dx}>
              <rect x={x + dx - 10} y={y - 14 - (i % 2) * 6} width={20} height={18} rx={8} fill={['#FFB4C8', '#FFFFFF', '#A8D98A'][i]} {...thin} />
              <circle cx={x + dx - 3} cy={y - 9 - (i % 2) * 6} r={2.5} fill="#FFFFFF" />
            </g>
          ))}
        </g>
      );
    case 'beef-bacon': {
      const d = `M${x - 30} ${y}q8-10 15 0t15 0t15 0t15 0`;
      return (
        <g transform={`rotate(-12 ${x} ${y})`}>
          <path d={d} fill="none" stroke={INK} strokeWidth={17} strokeLinecap="round" />
          <path d={d} fill="none" stroke="#A8442E" strokeWidth={11} strokeLinecap="round" />
          <path d={d} fill="none" stroke="#E8A27E" strokeWidth={3} strokeLinecap="round" />
        </g>
      );
    }
    case 'egg':
      return (
        <g>
          <path
            d={`M${x - 30} ${y}q-6-18 14-22q10-12 28-4q18 2 16 18q4 14-14 16q-14 6-30 0q-14 0-14-8Z`}
            fill="#FFFFFF"
            {...ink}
          />
          <circle cx={x + 2} cy={y - 8} r={11} fill="#FFB627" {...thin} />
          <circle cx={x - 1} cy={y - 11} r={3} fill="#fff" />
        </g>
      );
    default:
      return null;
  }
}

/** A topping drawn on its own, as the icon for its choice card in the builder. */
export function ToppingSwatch({ kind, className }: { kind: ToppingKind; className?: string }) {
  return (
    <svg viewBox="-44 -38 88 60" className={className} aria-hidden focusable="false">
      <ToppingArt kind={kind} x={0} y={0} />
    </svg>
  );
}

/** Where toppings sit on the top pancake: the first two get the middle. */
const SLOTS = [
  { dx: 0, dy: -8 },
  { dx: -70, dy: -2 },
  { dx: 70, dy: -2 },
  { dx: -30, dy: -18 },
];

function SideArt({ kind }: { kind: string }) {
  const x = 410;
  const y = 360;
  switch (kind) {
    case 'fruit':
      return (
        <g>
          <path d={`M${x - 40} ${y - 30}h80l-10 52q-2 10-12 10h-36q-10 0-12-10Z`} fill="#C7B5FF" {...ink} />
          <Berry x={x - 18} y={y - 36} r={11} c="#FF4F64" />
          <circle cx={x + 4} cy={y - 40} r={12} fill="#55B85A" {...thin} />
          <Berry x={x + 22} y={y - 34} r={10} />
          <path d={`M${x - 8} ${y - 48}l-8-10h20Z`} fill="#FF6B57" {...thin} />
        </g>
      );
    case 'hashbrown':
      return (
        <g>
          <ellipse cx={x} cy={y + 20} rx={56} ry={12} fill="#FFFFFF" {...ink} />
          <rect x={x - 46} y={y - 20} width={58} height={36} rx={14} fill="#F2B544" {...ink} transform={`rotate(-10 ${x - 17} ${y})`} />
          <rect x={x - 6} y={y - 28} width={54} height={36} rx={14} fill="#F6C26B" {...ink} transform={`rotate(8 ${x + 20} ${y - 10})`} />
        </g>
      );
    case 'babyccino':
      return (
        <g>
          <ellipse cx={x} cy={y + 22} rx={46} ry={11} fill="#FFFFFF" {...ink} />
          <path d={`M${x - 30} ${y - 18}h60q0 40-30 40t-30-40Z`} fill="#7FDDB8" {...ink} />
          <ellipse cx={x} cy={y - 18} rx={30} ry={9} fill="#FFF8EC" {...thin} />
          {[-12, -2, 9, 4, -7].map((dx, i) => (
            <circle key={i} cx={x + dx} cy={y - 18 + (i % 2 ? -3 : 2)} r={2.5} fill="#6B3F2A" />
          ))}
        </g>
      );
    case 'iced-latte':
      return (
        <g>
          <rect x={x + 6} y={y - 110} width={9} height={60} rx={3} fill="#FF6B57" {...thin} transform={`rotate(12 ${x + 10} ${y - 80})`} />
          <path d={`M${x - 30} ${y - 76}h60l-6 96q-1 10-11 10h-26q-10 0-11-10Z`} fill="#FFFFFF" {...ink} />
          <path d={`M${x - 27} ${y - 40}h54l-4 60q-1 10-11 10h-24q-10 0-11-10Z`} fill="#B9774A" />
          <rect x={x - 18} y={y - 64} width={18} height={16} rx={4} fill="#FFFFFF" fillOpacity={0.8} {...thin} />
          <rect x={x + 2} y={y - 52} width={16} height={14} rx={4} fill="#FFFFFF" fillOpacity={0.8} {...thin} />
          <path d={`M${x - 30} ${y - 76}h60l-6 96q-1 10-11 10h-26q-10 0-11-10Z`} fill="none" {...ink} />
        </g>
      );
    default:
      return null;
  }
}

/** Each side drawn on its own, framed to its size. */
const SIDE_VIEWBOX: Record<string, string> = {
  fruit: '358 296 104 104',
  hashbrown: '348 296 124 104',
  babyccino: '352 310 116 92',
  'iced-latte': '342 246 136 150',
};

/** A side drawn on its own, as the icon for its choice card. "No side" gets a crossed-out circle. */
export function SideSwatch({ kind, className }: { kind: string; className?: string }) {
  if (kind === 'none') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden focusable="false" fill="none" stroke={INK} strokeWidth={2.5} strokeLinecap="round">
        <circle cx="12" cy="12" r="8" />
        <path d="m6.5 6.5 11 11" />
      </svg>
    );
  }
  return (
    <svg viewBox={SIDE_VIEWBOX[kind] ?? '338 240 144 156'} className={className} aria-hidden focusable="false">
      <SideArt kind={kind} />
    </svg>
  );
}

export function describeStack(stack: Stack) {
  const base = bases.find((b) => b.id === stack.base) ?? bases[0];
  const names = (ids: string[], list: { id: string; name: string }[]) =>
    ids.map((id) => list.find((x) => x.id === id)?.name.toLowerCase()).filter(Boolean);
  const tops = names(stack.toppings, toppings);
  const sauceNames = names(stack.sauces, sauces);
  const side = sides.find((s) => s.id === stack.side);
  const side_ = side && side.kind !== 'none' ? `, with a ${side.name.toLowerCase()} on the side` : '';
  return (
    [
      `${clampHeight(stack.height)} ${base.name.toLowerCase()} pancakes`,
      tops.length ? `topped with ${tops.join(', ')}` : 'with no toppings',
      sauceNames.length ? `and ${sauceNames.join(' and ')}` : 'and no sauce',
    ].join(' ') + side_
  );
}

export function PancakePreview({ stack, className, compact = false }: { stack: Stack; className?: string; compact?: boolean }) {
  const reduced = useReducedMotion();
  const base = bases.find((b) => b.id === stack.base) ?? bases[0];
  const height = clampHeight(stack.height);
  const topY = PLATE_Y - 24 - (height - 1) * STEP - PANCAKE_H / 2; // top edge of the top pancake
  const sauceList = stack.sauces.map((id) => sauces.find((s) => s.id === id)).filter(Boolean) as typeof sauces;
  const toppingList = stack.toppings.map((id) => toppings.find((t) => t.id === id)).filter(Boolean) as typeof toppings;
  const side = sides.find((s) => s.id === stack.side);
  const drop = reduced ? false : { y: -120, opacity: 0 };
  const spring = { type: 'spring' as const, stiffness: 320, damping: 22 };

  return (
    <svg
      viewBox={compact ? `40 40 ${W - 40} ${H - 40}` : `0 0 ${W} ${H}`}
      className={className}
      role="img"
      aria-label={`Preview of your stack: ${describeStack(stack)}.`}
    >
      {/* Plate */}
      <ellipse cx={CX + 3} cy={PLATE_Y + 6} rx={170} ry={30} fill={INK} />
      <ellipse cx={CX} cy={PLATE_Y} rx={170} ry={30} fill="#FFFFFF" {...ink} />
      <ellipse cx={CX} cy={PLATE_Y} rx={124} ry={18} fill="none" stroke="#8FD3FF" strokeWidth={4} />

      {/* Pancakes, bottom up */}
      <AnimatePresence initial={false}>
        {Array.from({ length: height }, (_, i) => {
          const y = PLATE_Y - 24 - i * STEP;
          const wob = i % 2 === 0 ? -3 : 4;
          return (
            <motion.g key={`p${i}`} initial={drop} animate={{ y: 0, opacity: 1 }} exit={reduced ? { opacity: 0 } : { y: -60, opacity: 0 }} transition={spring}>
              <motion.rect
                x={CX - 120 + wob}
                y={y - PANCAKE_H / 2}
                width={240}
                height={PANCAKE_H}
                rx={PANCAKE_H / 2}
                initial={false}
                animate={{ fill: base.colour }}
                transition={{ duration: reduced ? 0 : 0.3 }}
                {...ink}
              />
              <motion.path
                d={`M${CX - 100 + wob} ${y + 7}h200`}
                initial={false}
                animate={{ stroke: base.edge }}
                strokeWidth={4}
                strokeLinecap="round"
              />
            </motion.g>
          );
        })}
      </AnimatePresence>

      {/* Sauce drips, one layer per sauce */}
      <AnimatePresence initial={false}>
        {sauceList.map((sauce, i) => {
          const off = i * 10;
          const a = 26 + i * 8;
          const b = 40 - i * 10;
          const c = 18 + i * 6;
          const d = `M${CX - 104 + off} ${topY + 10}q-4-14 18-14h160q22 0 18 14q-2 9-10 8v${a}q0 9-8 9t-8-9v-${a}h-34v${b}q0 9-8 9t-8-9v-${b}h-66v${c}q0 8-8 8t-8-8v-${c}h-22q-8 0-14-8Z`;
          return (
            <motion.path
              key={sauce.id}
              d={d}
              fill={sauce.colour}
              {...ink}
              strokeWidth={4}
              initial={reduced ? false : { opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.35 }}
            />
          );
        })}
      </AnimatePresence>

      {/* Toppings */}
      <AnimatePresence initial={false}>
        {toppingList.map((topping, i) => {
          const slot = SLOTS[i % SLOTS.length];
          return (
            <motion.g
              key={topping.id}
              initial={reduced ? false : { opacity: 0, y: -40, scale: 0.6 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -30 }}
              transition={spring}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            >
              <ToppingArt kind={topping.kind} x={CX + slot.dx} y={topY + slot.dy} />
            </motion.g>
          );
        })}
      </AnimatePresence>

      {/* Side */}
      <AnimatePresence initial={false} mode="wait">
        {side && side.kind !== 'none' ? (
          <motion.g
            key={side.id}
            initial={reduced ? false : { opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: reduced ? 0 : 30 }}
            transition={spring}
          >
            <SideArt kind={side.kind} />
          </motion.g>
        ) : null}
      </AnimatePresence>
    </svg>
  );
}
