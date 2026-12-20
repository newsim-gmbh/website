import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCta } from "@/components/MobileCta";
import { UseCaseDetail } from "@/components/templates/UseCaseDetail";
import { useCases } from "@/lib/content";
import { getGuidesBySlugs } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

// Welle 2: feste Guide-Zuordnung laut Briefing-Tabelle (keine automatische productLinks-Umkehrung).
const USE_CASE_GUIDES: Record<string, string[]> = {
  "stadtwerke-isp-glasfaser": ["mobilfunk-stadtwerke-glasfaser", "white-label-mobilfunk", "mvno-kosten-deutschland"],
  "mobilfunk-fachhandel": ["mobilfunk-fachhandel-eigenmarke", "branded-reseller-oder-white-label"],
  "banken-versicherungen": ["mobilfunk-banken-fintechs-apps", "eigene-esim-sim-karte-anbieten"],
  vereine: ["mobilfunk-vereine-creator", "branded-reseller-oder-white-label"],
  influencer: ["mobilfunk-vereine-creator", "eigene-mobilfunkmarke-gruenden"],
};

export function generateStaticParams() {
  return useCases.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const useCase = useCases.find((u) => u.slug === slug);
  return pageMetadata({
    path: `/use-cases/${slug}`,
    title: useCase ? `${useCase.name} — newSIM Use Cases` : "Use Case — newSIM",
    description: useCase?.heroTagline,
    image: useCase ? `/${useCase.image}` : undefined,
  });
}

export default async function UseCasePage({ params }: { params: Params }) {
  const { slug } = await params;
  const useCase = useCases.find((u) => u.slug === slug);
  if (!useCase) notFound();
  const relatedGuides = getGuidesBySlugs(USE_CASE_GUIDES[slug] ?? []);

  return (
    <>
      <Header />
      <main>
        <UseCaseDetail useCase={useCase} relatedGuides={relatedGuides} />
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}
