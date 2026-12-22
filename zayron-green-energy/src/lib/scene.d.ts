export type Viewer = {
  move: (angle: number, distance: number) => void;
  destroy: () => void;
};
export function renderSite(host: HTMLElement): Viewer;
