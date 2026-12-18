import fs from "node:fs";
import path from "node:path";
import { siteUrl } from "./seo";

// Fertiges JSON-LD je Guide-Seite (Article, FAQPage, BreadcrumbList, HowTo wo
// vorhanden) kommt aus content/guides-jsonld/<slug>.json, Hub aus _hub.json —
// beide 1:1 aus dem Briefing-Paket übernommen. Diese Dateien referenzieren
// Organization/WebSite per @id, deshalb hängen wir die passenden Knoten hier
// in denselben @graph, statt uns auf die separaten Schema-Tags in
// app/layout.tsx zu verlassen (die werden von Crawlern nicht automatisch
// zusammengeführt).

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
  // LinkedIn-URL fehlt noch (nicht im Code verifizierbar) — bei Bedarf ergänzen.
  sameAs: ["https://www.instagram.com/newsimgmbh/"],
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

export function getGuideJsonLd(slug: string) {
  const graph = loadGraph(slug).map(withFixedImage);
  return { "@context": "https://schema.org", "@graph": [...graph, organizationNode] };
}

export function getHubJsonLd() {
  const graph = loadGraph("_hub");
  return { "@context": "https://schema.org", "@graph": [...graph, websiteNode] };
}
