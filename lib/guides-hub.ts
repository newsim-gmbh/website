import fs from "node:fs";
import path from "node:path";
import type { Locale } from "./i18n/config";

// Inhalte der Hub-Seite /guides — 1:1 aus Website-Input/data/hub.json
// übernommen (H1, Lead, Beliebt-Pills, Start-hier-Text, Kategorien, Hub-FAQ,
// Glossar, CTA). Guide-Inhalte selbst kommen aus lib/guides.ts. Englische
// Übersetzung liegt parallel in content/guides-hub.en.json.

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

const cache = new Map<Locale, HubData>();

export function getHubData(locale: Locale = "de"): HubData {
  const cached = cache.get(locale);
  if (cached) return cached;
  const fileName = locale === "de" ? "guides-hub.json" : `guides-hub.${locale}.json`;
  const filePath = path.join(process.cwd(), "content", fileName);
  const data = JSON.parse(fs.readFileSync(filePath, "utf-8")) as HubData;
  cache.set(locale, data);
  return data;
}
