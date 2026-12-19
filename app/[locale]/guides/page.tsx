import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { LocalizedLink as Link } from "@/components/LocalizedLink";
import { GuidesExplorer } from "@/components/guides/GuidesExplorer";
import { CtaBand } from "@/components/guides/CtaBand";
import { getAllApprovedGuides, getGuide } from "@/lib/guides";
import { getHubData } from "@/lib/guides-hub";
import { getHubJsonLd } from "@/lib/guides-jsonld";
import { pageMetadata } from "@/lib/seo";
import { strings } from "@/lib/i18n/strings";
import { isLocale, type Locale } from "@/lib/i18n/config";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale) || locale === "de") return {};
  const hub = getHubData(locale as Locale);
  return pageMetadata({
    path: `/${locale}/guides`,
    canonicalPath: "/guides",
    title: hub.seoTitle,
    description: hub.metaDescription,
    image: "/hero-phone.webp",
  });
}

export default async function LocaleGuidesHubPage({ params }: { params: Params }) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam) || localeParam === "de") notFound();
  const locale = localeParam as Locale;

  const t = strings[locale].guides;
  const hub = getHubData(locale);
  const guides = getAllApprovedGuides(locale);
  const jsonLd = getHubJsonLd(locale);

  const explorerGuides = guides.map((g) => ({
    slug: g.slug,
    title: g.title,
    summary: g.summary,
    category: g.category,
    readingTime: g.readingTime,
    faqText: g.faq.map((f) => `${f.q} ${f.a}`).join(" "),
  }));

  const pillar = getGuide(hub.startHere.pillar, locale);
  const secondaryGuides = hub.startHere.secondary
    .map((slug) => getGuide(slug, locale))
    .filter((g): g is NonNullable<typeof g> => g !== null);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <section className="relative overflow-hidden bg-dark pt-32 pb-10 text-white sm:pt-36">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(600px circle at 15% 10%, rgba(148,184,233,0.25), transparent 60%)",
            }}
          />
          <Container className="relative">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-white/50">
              <Link href="/" className="hover:text-white/80">
                {t.breadcrumbHome}
              </Link>
              <span aria-hidden>/</span>
              <span className="text-white/70">{t.breadcrumbGuides}</span>
            </nav>

            <p className="mt-6 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-white/70 uppercase">
              {hub.eyebrow}
            </p>
            <h1 className="font-heading balance mt-5 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
              {hub.h1}
            </h1>
            <p className="balance mt-5 max-w-xl text-lg leading-relaxed text-white/70">{hub.lead}</p>
          </Container>
        </section>

        <GuidesExplorer
          guides={explorerGuides}
          categories={hub.categories}
          popular={hub.popular}
          searchPlaceholder={hub.searchPlaceholder}
          heading={hub.sections.allGuides[0]}
          subheading={hub.sections.allGuides[1]}
        />

        {pillar && (
          <section className="bg-background pb-16 sm:pb-20">
            <Container>
              <p className="text-sm font-medium tracking-wide text-primary-ink uppercase">{hub.startHere.eyebrow}</p>
              <h2 className="font-heading mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {hub.startHere.h2}
              </h2>
              <p className="balance mt-3 max-w-2xl text-ink-soft">{hub.startHere.text}</p>

              <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
                <Reveal className="rounded-3xl border border-line bg-surface p-7 sm:p-9">
                  <p className="font-heading text-xl font-bold text-ink sm:text-2xl">{pillar.title}</p>
                  <ul className="mt-5 space-y-2.5">
                    {hub.startHere.pillarPoints.map((point) => (
                      <li key={point} className="flex gap-2.5 text-[15px] leading-snug text-ink-soft">
                        <svg
                          viewBox="0 0 16 16"
                          className="mt-1 h-4 w-4 shrink-0 text-primary-ink"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.8}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M3.5 8.5l3 3 6-7" />
                        </svg>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/guides/${pillar.slug}`}
                    className="font-heading mt-7 inline-flex items-center justify-center rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-primary-ink"
                  >
                    {hub.startHere.pillarButton}
                  </Link>
                </Reveal>

                <div className="space-y-6">
                  {secondaryGuides.map((g) => (
                    <Reveal key={g.slug} className="rounded-3xl border border-line bg-surface p-6">
                      <p className="font-heading font-bold text-ink">{g.title}</p>
                      <p className="mt-2 line-clamp-2 text-sm text-ink-soft">{g.summary}</p>
                      <Link href={`/guides/${g.slug}`} className="mt-3 inline-block text-sm font-medium text-primary-ink underline underline-offset-2">
                        {t.readGuide} →
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            </Container>
          </section>
        )}

        <section className="bg-dark py-16 text-white sm:py-20">
          <Container>
            <p className="text-sm font-medium tracking-wide text-primary uppercase">{hub.sections.faq[0]}</p>
            <h2 className="font-heading mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{hub.sections.faq[1]}</h2>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {hub.faq.map((item) => (
                <div key={item.q} className="card-dark-gradient rounded-2xl border border-dark-line p-6">
                  <p className="font-heading font-bold">{item.q}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{item.a}</p>
                  <Link href={`/guides/${item.guide}`} className="mt-3 inline-block text-sm font-medium text-primary underline underline-offset-2">
                    {t.moreAboutGuide} →
                  </Link>
                </div>
              ))}
            </div>

            <div className="mt-12 border-t border-dark-line pt-10">
              <p className="font-heading text-sm font-bold tracking-wide text-white/50 uppercase">
                {hub.sections.glossary}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {hub.glossary.map((item) => (
                  <Link
                    key={item.term}
                    href={`/guides/${item.guide}`}
                    className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70 transition-colors hover:border-white/30 hover:text-white"
                  >
                    {item.term}
                  </Link>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <CtaBand
          eyebrow={hub.cta.eyebrow}
          title={hub.cta.title}
          text={hub.cta.text}
          primary={{ label: hub.cta.primary[0], href: hub.cta.primary[1] }}
          secondary={{ label: hub.cta.secondary[0], href: hub.cta.secondary[1] }}
        />
      </main>
      <Footer />
    </>
  );
}
