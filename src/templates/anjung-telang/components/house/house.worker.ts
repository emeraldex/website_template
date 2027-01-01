import { buildHouse } from './house';

/** Builds the house away from the page's own thread, so scrolling never waits for it. */
const scope = self as unknown as { onmessage: ((event: MessageEvent<boolean>) => void) | null; postMessage: (message: unknown, transfer: Transferable[]) => void };
scope.onmessage = (event) => {
  const { mesh } = buildHouse(event.data);
  scope.postMessage(mesh, Object.values(mesh).filter((v): v is Float32Array => ArrayBuffer.isView(v)).map((v) => v.buffer as ArrayBuffer));
};
