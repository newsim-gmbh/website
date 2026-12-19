import fs from "node:fs";
import path from "node:path";
import { siteUrl } from "./seo";
import { getGuide, getAllApprovedGuides } from "./guides";
import { getHubData } from "./guides-hub";
import type { Locale } from "./i18n/config";
import { localizedPath } from "./i18n/paths";

// Deutsches JSON-LD (Article/FAQPage/BreadcrumbList/HowTo je Guide,
// CollectionPage/ItemList/BreadcrumbList für den Hub) kommt fertig, 1:1 aus
// dem Briefing-Paket übernommen, aus content/guides-jsonld/<slug>.json bzw.
// _hub.json. Diese Dateien referenzieren Organization/WebSite per @id,
// deshalb hängen wir die passenden Knoten hier in denselben @graph, statt
// uns auf die separaten Schema-Tags in app/layout.tsx zu verlassen (die
// werden von Crawlern nicht automatisch zusammengeführt).
//
// Für Englisch gibt es keine vorab freigegebene JSON-LD-Datei — die wird
// hier aus den übersetzten Guide-/Hub-Daten generiert (gleiche Struktur,
// englische Felder, /en/-Pfade), damit Anzeige-Text und Structured Data nie
// auseinanderlaufen.

const JSONLD_DIR = path.join(process.cwd(), "content", "guides-jsonld");

const ORG_ID = `${siteUrl}/#organization`;
const WEBSITE_ID = `${siteUrl}/#website`;

// Platzhalter-Bildpfad aus den gelieferten Dateien (/og/guides/<slug>.png)
// existiert noch nicht — bis die automatische OG-Kachel-Generierung steht,
// auf ein vorhandenes, echtes Bild zeigen (vgl. Briefing: "falls die Pfade
// anders sind" -> Pfad anpassen).
const FALLBACK_IMAGE = `${siteUrl}/hero-phone.webp`;

const organizationNode = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "newSIM GmbH",
  url: siteUrl,
  logo: `${siteUrl}/logo-newsim-positive.svg`,
  address: { "@type": "PostalAddress", addressLocality: "Marburg", addressCountry: "DE" },
  email: "service@newsim.de",
  knowsAbout: [
    "White-Label-Mobilfunk",
    "MVNO",
    "MVNE",
    "Branded Reseller",
    "eSIM",
    "Mobilfunk für Stadtwerke",
    "IoT/M2M",
  ],
  sameAs: ["https://www.instagram.com/newsimgmbh/", "https://www.linkedin.com/company/newsim-gmbh/"],
};

const websiteNode = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: "newSIM",
  url: siteUrl,
};

type JsonLdNode = Record<string, unknown>;

function loadGraph(fileBase: string): JsonLdNode[] {
  const filePath = path.join(JSONLD_DIR, `${fileBase}.json`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const parsed = JSON.parse(raw) as { "@graph": JsonLdNode[] };
  return parsed["@graph"];
}

function withFixedImage(node: JsonLdNode): JsonLdNode {
  if (node["@type"] === "Article" && typeof node.image === "string") {
    return { ...node, image: FALLBACK_IMAGE };
  }
  return node;
}

function absoluteGuidePath(slugOrPath: string, locale: Locale): string {
  return `${siteUrl}${localizedPath(slugOrPath, locale)}`;
}

/** Programmatisch generiertes JSON-LD für nicht-deutsche Guide-Seiten, aus den übersetzten Guide-Daten. */
function buildGuideGraph(slug: string, locale: Locale): JsonLdNode[] {
  const guide = getGuide(slug, locale);
  if (!guide) return [];
  const url = absoluteGuidePath(`/guides/${slug}`, locale);
  const guidesUrl = absoluteGuidePath("/guides", locale);
  const langTag = { en: "en", es: "es", fr: "fr" }[locale as "en" | "es" | "fr"] ?? "en";

  const article: JsonLdNode = {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: guide.seoTitle,
    description: guide.metaDescription,
    abstract: guide.summary,
    inLanguage: langTag,
    datePublished: guide.published,
    dateModified: guide.updated,
    mainEntityOfPage: url,
    image: FALLBACK_IMAGE,
    author: { "@type": "Person", name: guide.author, worksFor: { "@id": ORG_ID } },
    publisher: { "@id": ORG_ID },
    keywords: guide.secondaryKeywords,
    citation: guide.sources.map((s) => s.url),
  };

  const faqPage: JsonLdNode = {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: guide.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumb: JsonLdNode = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "newsim.de", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Guides", item: guidesUrl },
      { "@type": "ListItem", position: 3, name: guide.title, item: url },
    ],
  };

  const graph = [article, faqPage, breadcrumb];

  if (guide.howTo) {
    graph.push({
      "@type": "HowTo",
      "@id": `${url}#howto`,
      name: guide.howTo.name,
      step: guide.howTo.steps.map((step, i) => ({ "@type": "HowToStep", position: i + 1, name: step })),
    });
  }

  return graph;
}

function buildHubGraph(locale: Locale): JsonLdNode[] {
  const hub = getHubData(locale);
  const guides = getAllApprovedGuides(locale);
  const url = absoluteGuidePath("/guides", locale);
  const langTag = { en: "en", es: "es", fr: "fr" }[locale as "en" | "es" | "fr"] ?? "en";

  const collectionPage: JsonLdNode = {
    "@type": "CollectionPage",
    "@id": `${url}#page`,
    name: hub.seoTitle,
    description: hub.metaDescription,
    url,
    inLanguage: langTag,
    isPartOf: { "@id": WEBSITE_ID },
    hasPart: guides.map((g) => ({ "@id": `${absoluteGuidePath(`/guides/${g.slug}`, locale)}#article` })),
  };

  const itemList: JsonLdNode = {
    "@type": "ItemList",
    itemListElement: guides.map((g, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absoluteGuidePath(`/guides/${g.slug}`, locale),
      name: g.title,
    })),
  };

  const breadcrumb: JsonLdNode = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "newsim.de", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Guides", item: url },
    ],
  };

  return [collectionPage, itemList, breadcrumb];
}

export function getGuideJsonLd(slug: string, locale: Locale = "de") {
  if (locale === "de") {
    const graph = loadGraph(slug).map(withFixedImage);
    return { "@context": "https://schema.org", "@graph": [...graph, organizationNode] };
  }
  return { "@context": "https://schema.org", "@graph": [...buildGuideGraph(slug, locale), organizationNode] };
}

export function getHubJsonLd(locale: Locale = "de") {
  if (locale === "de") {
    const graph = loadGraph("_hub");
    return { "@context": "https://schema.org", "@graph": [...graph, websiteNode] };
  }
  return { "@context": "https://schema.org", "@graph": [...buildHubGraph(locale), websiteNode] };
}
