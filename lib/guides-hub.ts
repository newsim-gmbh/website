import fs from "node:fs";
import path from "node:path";

// Inhalte der Hub-Seite /guides — 1:1 aus Website-Input/data/hub.json
// übernommen (H1, Lead, Beliebt-Pills, Start-hier-Text, Kategorien, Hub-FAQ,
// Glossar, CTA). Guide-Inhalte selbst kommen aus lib/guides.ts.

export interface HubFaqItem {
  q: string;
  a: string;
  guide: string;
}

export interface HubGlossaryItem {
  term: string;
  guide: string;
}

export interface HubData {
  url: string;
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  searchPlaceholder: string;
  popular: [string, string][];
  startHere: {
    eyebrow: string;
    h2: string;
    text: string;
    pillar: string;
    pillarButton: string;
    pillarPoints: string[];
    secondary: string[];
  };
  sections: {
    allGuides: [string, string];
    faq: [string, string];
    glossary: string;
  };
  categories: string[];
  faq: HubFaqItem[];
  glossary: HubGlossaryItem[];
  cta: {
    eyebrow: string;
    title: string;
    text: string;
    primary: [string, string];
    secondary: [string, string];
  };
}

let cached: HubData | null = null;

export function getHubData(): HubData {
  if (cached) return cached;
  const filePath = path.join(process.cwd(), "content", "guides-hub.json");
  cached = JSON.parse(fs.readFileSync(filePath, "utf-8")) as HubData;
  return cached;
}
