import { createLucideIcon } from 'lucide-react';

/** A pancake stack with a pat of butter, drawn in Lucide's 24px grid (Lucide has no pancake icon). */
export const Pancakes = createLucideIcon('pancakes', [
  ['ellipse', { cx: '12', cy: '7', rx: '9', ry: '3', key: 'top' }],
  ['path', { d: 'M3 7v3c0 1.66 4 3 9 3s9-1.34 9-3V7', key: 'one' }],
  ['path', { d: 'M3 10v3c0 1.66 4 3 9 3s9-1.34 9-3v-3', key: 'two' }],
  ['path', { d: 'M3 13v3c0 1.66 4 3 9 3s9-1.34 9-3v-3', key: 'three' }],
  ['path', { d: 'M10 6.5h4', key: 'butter' }],
]);
