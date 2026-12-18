import { Header } from "@/components/Header";
import { MobileCta } from "@/components/MobileCta";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/Container";
import { LocalizedLink as Link } from "@/components/LocalizedLink";
import { RelatedGuides } from "@/components/guides/RelatedGuides";
import { getHubData } from "@/lib/guides-hub";
import { getGuide } from "@/lib/guides";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { BusinessValue } from "@/components/sections/BusinessValue";
import { ModelComparison } from "@/components/sections/ModelComparison";
import { Capabilities } from "@/components/sections/Capabilities";
import { WhiteLabelBlocks } from "@/components/sections/WhiteLabelBlocks";
import { Platform } from "@/components/sections/Platform";
import { SocialProof } from "@/components/sections/SocialProof";
import { UseCaseTeaser } from "@/components/sections/UseCaseTeaser";
import { Tariffs } from "@/components/sections/Tariffs";
import { LaunchProcess } from "@/components/sections/LaunchProcess";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCta } from "@/components/sections/FinalCta";

export default function Home() {
  const popularGuides = getHubData()
    .popular.map(([, slug]) => getGuide(slug))
    .filter((g): g is NonNullable<typeof g> => g !== null);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <BusinessValue />
        <ModelComparison />
        <Capabilities />
        <WhiteLabelBlocks />
        <Platform />
        <SocialProof />
        <UseCaseTeaser />
        <Tariffs />
        <LaunchProcess />
        {popularGuides.length > 0 && (
          <section className="bg-background py-16 sm:py-20">
            <Container>
              <RelatedGuides guides={popularGuides} title="Guides für den Einstieg" />
              <Link href="/guides" className="mt-6 inline-block text-sm font-medium text-primary-ink">
                Alle Guides ansehen →
              </Link>
            </Container>
          </section>
        )}
        <FAQ />
        <FinalCta />
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}
