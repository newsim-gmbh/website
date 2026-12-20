import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { Locale } from "./i18n/config";

// Wissensbereich /guides — Datenquelle sind die Markdown-Dateien in
// content/guides/*.md (Deutsch, Quelle der Wahrheit) bzw.
// content/guides/en/*.md (Englische Übersetzung), YAML-Frontmatter +
// Markdown-Body, siehe Guide-Vorlage_und_Schreibregeln.md für die
// Feldbedeutung. Live geht nur status: freigegeben — alles andere bekommt
// keine Route (kein Eintrag in generateStaticParams(), also auch keine
// Sitemap/Hub-Erwähnung).
//
// [prüfen entfernt vor Livegang? Build bricht sonst ab (siehe assertGuideIsClean).
// draftNotes wird absichtlich nirgends ausgelesen — darf nie gerendert werden.

function guidesDir(locale: Locale): string {
  return locale === "de" ? path.join(process.cwd(), "content", "guides") : path.join(process.cwd(), "content", "guides", locale);
}

export interface KeyFact {
  label: string;
  value: string;
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideSource {
  title: string;
  publisher: string;
  url: string;
}

export interface GuideCta {
  title: string;
  text: string;
  button: string;
  href: string;
}

export interface GuideHowTo {
  name: string;
  steps: string[];
}

export interface TocEntry {
  id: string;
  text: string;
}

export interface Guide {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  category: string;
  audience: string[];
  author: string;
  authorRole: string;
  reviewedBy: string;
  published: string;
  updated: string;
  reviewed: string;
  readingTime: number;
  summary: string;
  keyFacts: KeyFact[];
  faq: GuideFaq[];
  howTo?: GuideHowTo;
  sources: GuideSource[];
  related: string[];
  productLinks: string[];
  cta: GuideCta;
  bodyHtml: string;
  toc: TocEntry[];
}

/** Reihenfolge im Hub/Sitemap — entspricht Website-Input/data/guides.json. */
export const GUIDE_ORDER = [
  "eigene-mobilfunkmarke-gruenden",
  "mvno-deutschland",
  "mvno-mvne-mvna-unterschied",
  "mvno-kosten-deutschland",
  "branded-reseller-oder-white-label",
  "eigene-handytarife-anbieten",
  "eigene-esim-sim-karte-anbieten",
  "was-ist-ein-mvne",
  "white-label-mobilfunk",
  "mobilfunk-stadtwerke-glasfaser",
  "mobilfunk-fachhandel-eigenmarke",
  "mobilfunk-banken-fintechs-apps",
  "mobilfunk-vereine-creator",
] as const;

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

/** Lokalisiertes Anzeigedatum (DE: TT.MM.JJJJ, sonst ausgeschrieben); ISO (YYYY-MM-DD) bleibt im JSON-LD. */
export function formatDate(iso: string, locale: Locale = "de"): string {
  if (locale === "de") {
    const [y, m, d] = iso.split("-");
    return `${d}.${m}.${y}`;
  }
  const localeTag = { en: "en-US", es: "es-ES", fr: "fr-FR" }[locale as "en" | "es" | "fr"] ?? "en-US";
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(localeTag, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

function assertGuideIsClean(slug: string, raw: string) {
  if (raw.includes("[prüfen")) {
    throw new Error(
      `Guide "${slug}" enthält noch "[prüfen" — darf nicht live gehen. Build abgebrochen.`
    );
  }
}

// Marke für den "Aus der Praxis"-Kasten je Sprache: Label im Markdown-Text (Regex)
// und sichtbares Eyebrow-Label in der gerenderten Karte.
const PRACTICE_MARKERS: Record<string, { pattern: string; label: string }> = {
  de: { pattern: "Aus der Praxis:?", label: "AUS DER PRAXIS" },
  en: { pattern: "From practice:?", label: "FROM PRACTICE" },
  es: { pattern: "De la práctica:?", label: "DE LA PRÁCTICA" },
  fr: { pattern: "Retour d'expérience ?:?", label: "RETOUR D'EXPÉRIENCE" },
};

/**
 * Links auf noch nicht freigegebene Guides (z. B. Entwurf mvne-anbieter-deutschland)
 * dürfen keinen 404 erzeugen: das <a> fällt weg, der Linktext bleibt als reiner Text stehen.
 * Sobald der Ziel-Guide freigegeben ist, erscheint der Link beim nächsten Build automatisch wieder.
 */
function stripUnapprovedGuideLinks(html: string, approvedSlugs: readonly string[]): string {
  return html.replace(/<a href="\/guides\/([a-z0-9-]+)">([\s\S]*?)<\/a>/g, (match, slug: string, text: string) =>
    approvedSlugs.includes(slug) ? match : text
  );
}

function renderBodyHtml(markdown: string, locale: Locale = "de", approvedSlugs: readonly string[] = []): string {
  let html = marked.parse(markdown, { gfm: true, async: false }) as string;
  html = stripUnapprovedGuideLinks(html, approvedSlugs);

  // H2-Überschriften bekommen Sprung-IDs (für Inhaltsverzeichnis + Scroll-Spy).
  html = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_m, inner) => {
    const plain = inner.replace(/<[^>]+>/g, "").trim();
    return `<h2 id="${slugifyHeading(plain)}">${inner}</h2>`;
  });

  // Tabellen horizontal scrollbar wrappen (mobil).
  html = html.replace(/<table>/g, '<div class="guide-table-wrap"><table>').replace(/<\/table>/g, "</table></div>");

  // Blockquote, der mit der sprachspezifischen "Aus der Praxis"-Marke beginnt, wird zur grauen Verlaufskarte.
  const marker = PRACTICE_MARKERS[locale] ?? PRACTICE_MARKERS.de;
  const practiceRegex = new RegExp(
    `<blockquote>\\s*<p>\\s*<strong>${marker.pattern}<\\/strong>\\s*([\\s\\S]*?)<\\/p>([\\s\\S]*?)<\\/blockquote>`,
    "i"
  );
  html = html.replace(
    practiceRegex,
    (_m, firstParaRest: string, restParas: string) =>
      `<div class="guide-practice-card"><p class="guide-practice-eyebrow">${marker.label}</p><div class="guide-practice-body"><p>${firstParaRest}</p>${restParas}</div></div>`
  );

  return html;
}

function extractToc(markdown: string): TocEntry[] {
  const tokens = marked.lexer(markdown);
  const toc: TocEntry[] = [];
  for (const token of tokens) {
    if (token.type === "heading" && token.depth === 2) {
      toc.push({ id: slugifyHeading(token.text), text: token.text });
    }
  }
  return toc;
}

function loadGuideFile(slug: string, locale: Locale): { frontmatter: Record<string, unknown>; body: string } | null {
  const filePath = path.join(guidesDir(locale), `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  assertGuideIsClean(slug, raw);
  const { data, content } = matter(raw);
  return { frontmatter: data, body: content };
}

function toGuide(slug: string, frontmatter: Record<string, unknown>, body: string, locale: Locale): Guide {
  const fm = frontmatter as Record<string, never>;
  const approvedSlugs = getApprovedSlugs(locale);
  return {
    slug,
    title: fm.title,
    seoTitle: fm.seoTitle,
    metaDescription: fm.metaDescription,
    primaryKeyword: fm.primaryKeyword,
    secondaryKeywords: fm.secondaryKeywords ?? [],
    category: fm.category,
    audience: fm.audience ?? [],
    author: fm.author,
    authorRole: fm.authorRole ?? "",
    reviewedBy: fm.reviewedBy,
    published: fm.published,
    updated: fm.updated,
    reviewed: fm.reviewed,
    readingTime: fm.readingTime,
    summary: fm.summary,
    keyFacts: fm.keyFacts ?? [],
    faq: fm.faq ?? [],
    howTo: fm.howTo,
    sources: fm.sources ?? [],
    related: ((fm.related ?? []) as string[]).filter((s) => approvedSlugs.includes(s)),
    productLinks: fm.productLinks ?? [],
    cta: fm.cta,
    bodyHtml: renderBodyHtml(body, locale, approvedSlugs),
    toc: extractToc(body),
    // draftNotes bewusst nicht übernommen — darf nie gerendert werden.
  };
}

/** Nur freigegebene Slugs, in der festen Hub-Reihenfolge. Grundlage für generateStaticParams, Sitemap, Hub. */
export function getApprovedSlugs(locale: Locale = "de"): string[] {
  return GUIDE_ORDER.filter((slug) => {
    const file = loadGuideFile(slug, locale);
    return file?.frontmatter.status === "freigegeben";
  });
}

export function getGuide(slug: string, locale: Locale = "de"): Guide | null {
  const file = loadGuideFile(slug, locale);
  if (!file || file.frontmatter.status !== "freigegeben") return null;
  return toGuide(slug, file.frontmatter, file.body, locale);
}

export function getAllApprovedGuides(locale: Locale = "de"): Guide[] {
  return getApprovedSlugs(locale)
    .map((slug) => getGuide(slug, locale))
    .filter((g): g is Guide => g !== null);
}

/** "Passende Guides" auf bestehenden Seiten — Umkehrung von productLinks, in Hub-Reihenfolge. */
export function getGuidesForProductPath(productPath: string, locale: Locale = "de", limit = 3): Guide[] {
  return getAllApprovedGuides(locale)
    .filter((g) => g.productLinks.includes(productPath))
    .slice(0, limit);
}

/** "Passende Guides" aus einer festen, explizit vorgegebenen Slug-Liste (z. B. Use-Case-Seiten, Welle 2). Nicht freigegebene Slugs fallen weg. */
export function getGuidesBySlugs(slugs: string[], locale: Locale = "de"): Guide[] {
  return slugs
    .map((slug) => getGuide(slug, locale))
    .filter((g): g is Guide => g !== null);
}
