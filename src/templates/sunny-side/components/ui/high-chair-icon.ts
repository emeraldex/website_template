import { createLucideIcon } from 'lucide-react';

/** An empty high chair with a tray, drawn in Lucide's 24px grid (Lucide's own "baby" icon is a face). */
export const HighChair = createLucideIcon('high-chair', [
  ['path', { d: 'M8 11V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6', key: 'back' }],
  ['path', { d: 'M4 11h16', key: 'tray' }],
  ['path', { d: 'M8 11 6 21', key: 'left-leg' }],
  ['path', { d: 'm16 11 2 10', key: 'right-leg' }],
  ['path', { d: 'M7 16.5h10', key: 'footrest' }],
]);
