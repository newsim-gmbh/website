import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { GuideHero } from "@/components/guides/GuideHero";
import { KeyFactsTable } from "@/components/guides/KeyFactsTable";
import { FaqAccordion } from "@/components/guides/FaqAccordion";
import { GuideSidebar } from "@/components/guides/GuideSidebar";
import { GuideExtraLinks } from "@/components/guides/GuideExtraLinks";
import { RelatedGuides } from "@/components/guides/RelatedGuides";
import { CtaBand } from "@/components/guides/CtaBand";
import { getApprovedSlugs, getGuide } from "@/lib/guides";
import { getGuideJsonLd } from "@/lib/guides-jsonld";
import { pageMetadata } from "@/lib/seo";
import { strings } from "@/lib/i18n/strings";

const t = strings.de.guides;

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return getApprovedSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return pageMetadata({
    path: `/guides/${guide.slug}`,
    title: guide.seoTitle,
    description: guide.metaDescription,
    image: "/hero-phone.webp",
  });
}

export default async function GuidePage({ params }: { params: Params }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const relatedGuides = guide.related.map((s) => getGuide(s)).filter((g): g is NonNullable<typeof g> => g !== null);
  const jsonLd = getGuideJsonLd(guide.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <GuideHero
          slug={guide.slug}
          title={guide.title}
          summary={guide.summary}
          category={guide.category}
          author={guide.author}
          authorRole={guide.authorRole}
          reviewedBy={guide.reviewedBy}
          reviewed={guide.reviewed}
          readingTime={guide.readingTime}
        />

        <section className="bg-background py-14 sm:py-20">
          <Container>
            <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-14">
              <GuideSidebar toc={guide.toc} cta={guide.cta} />

              <div className="min-w-0 flex-1">
                <Reveal>
                  <p className="font-heading mb-3 text-sm font-bold tracking-wide text-ink-soft uppercase">
                    {t.atAGlance}
                  </p>
                  <KeyFactsTable facts={guide.keyFacts} />
                </Reveal>

                <article
                  className="guide-article mt-10 max-w-none"
                  dangerouslySetInnerHTML={{ __html: guide.bodyHtml }}
                />

                <div id="haeufige-fragen" className="mt-14 scroll-mt-28">
                  <p className="font-heading mb-5 text-xl font-bold text-ink">{t.faqHeading}</p>
                  <FaqAccordion items={guide.faq} />
                </div>

                <div className="mt-14">
                  <GuideExtraLinks productLinks={guide.productLinks} />
                </div>

                {relatedGuides.length > 0 && (
                  <div className="mt-14">
                    <RelatedGuides guides={relatedGuides} title={t.relatedGuides} />
                  </div>
                )}
              </div>
            </div>
          </Container>
        </section>

        <CtaBand
          title={guide.cta.title}
          text={guide.cta.text}
          primary={{ label: guide.cta.button, href: guide.cta.href }}
          secondary={{ label: t.viewAllGuides, href: "/guides" }}
        />
      </main>
      <Footer />
    </>
  );
}
