import { labelSize } from './label';
import { makePile, makeSack, makeStalk, type CropId, type Grade, type Shape } from './shapes';

/** Builds shapes away from the page, so choosing a crop never holds up a tap or a scroll. */
export type Order = { key: string; at: number; crop: CropId; grade: Grade; count: number; label?: Uint8ClampedArray };
export type Made = { key: string; shape: Shape };

const build = ({ at, crop, grade, count, label }: Order): Shape => {
  if (at === 0) return makeStalk(crop, count);
  if (at === 1) return makePile(crop, grade, count);
  return makeSack(count, (u, v) => {
    if (!label) return null;
    const i = (Math.min(labelSize.h - 1, Math.floor(v * labelSize.h)) * labelSize.w + Math.min(labelSize.w - 1, Math.floor(u * labelSize.w))) * 4;
    return label[i + 3] > 110 ? [label[i], label[i + 1], label[i + 2]] : null;
  });
};

const scope = self as unknown as { onmessage: ((event: MessageEvent<Order>) => void) | null; postMessage: (made: Made, moved: Transferable[]) => void };
scope.onmessage = ({ data }) => {
  const shape = build(data);
  scope.postMessage({ key: data.key, shape }, [shape.place.buffer, shape.facing.buffer, shape.colour.buffer] as Transferable[]);
};
