import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCta } from "@/components/MobileCta";
import { ProductDetail } from "@/components/templates/ProductDetail";
import { models } from "@/lib/content";
import { getGuidesForProductPath, getGuide } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

// Welle 2: zusätzlich zu den automatisch per productLinks gefundenen Guides (siehe Briefing-Tabelle).
const EXTRA_PRODUCT_GUIDES: Record<string, string> = {
  "white-label-reseller": "white-label-mobilfunk",
  "white-label-mvne": "was-ist-ein-mvne",
};

export function generateStaticParams() {
  return models.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const model = models.find((m) => m.slug === slug);
  return pageMetadata({
    path: `/produkte/${slug}`,
    title: model ? `${model.navLabel} — newSIM Produkte` : "Produkt — newSIM",
    description: model?.tagline,
    image: model ? `/${model.image}` : undefined,
  });
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const model = models.find((m) => m.slug === slug);
  if (!model) notFound();
  const baseGuides = getGuidesForProductPath(`/produkte/${slug}`);
  const extraSlug = EXTRA_PRODUCT_GUIDES[slug];
  const extraGuide = extraSlug ? getGuide(extraSlug) : null;
  const relatedGuides =
    extraGuide && !baseGuides.some((g) => g.slug === extraGuide.slug) ? [...baseGuides, extraGuide] : baseGuides;

  return (
    <>
      <Header />
      <main>
        <ProductDetail model={model} relatedGuides={relatedGuides} />
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}
