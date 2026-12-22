export type Entry = Record<string, string>;
export interface Project extends Entry {
  title: string;
  location: string;
  capacity: string;
  stage: string;
  image: string;
  technology: string;
}
export interface Article extends Entry {
  title: string;
  category: string;
  body: string;
  image: string;
}
export interface Site {
  company: Entry;
  news: Article[];
  projects: Project[];
}
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer: unknown[][];
  }
}
