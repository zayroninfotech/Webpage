export type Weather = "sunny" | "windy" | "evening";
export interface Landscape {
  update: (weather: Weather, playing: boolean) => void;
  destroy: () => void;
}
export function createLandscape(host: HTMLElement): Landscape;
