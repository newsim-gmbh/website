import { LocalizedLink as Link } from "@/components/LocalizedLink";
import { Container } from "@/components/Container";
import { AiBar } from "./AiBar";
import { formatDate } from "@/lib/guides";
import { strings } from "@/lib/i18n/strings";
import type { Locale } from "@/lib/i18n/config";

export function GuideHero({
  slug,
  title,
  summary,
  category,
  author,
  authorRole,
  reviewedBy,
  reviewed,
  readingTime,
  locale = "de",
}: {
  slug: string;
  title: string;
  summary: string;
  category: string;
  author: string;
  authorRole: string;
  reviewedBy: string;
  reviewed: string;
  readingTime: number;
  locale?: Locale;
}) {
  const t = strings[locale].guides;
  const initials = author
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <section className="relative bg-dark pt-32 pb-14 text-white sm:pt-36 sm:pb-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          backgroundImage: "radial-gradient(600px circle at 15% 10%, rgba(148,184,233,0.25), transparent 60%)",
        }}
      />
      <Container className="relative">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-xs text-white/50">
            <Link href="/" className="shrink-0 hover:text-white/80">
              {t.breadcrumbHome}
            </Link>
            <span aria-hidden className="shrink-0">
              /
            </span>
            <Link href="/guides" className="shrink-0 hover:text-white/80">
              {t.breadcrumbGuides}
            </Link>
            <span aria-hidden className="shrink-0">
              /
            </span>
            <span className="truncate text-white/70">{title}</span>
          </nav>

          <div className="self-end sm:self-auto">
            <AiBar slug={slug} />
          </div>
        </div>

        <p className="mt-6 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-white/70 uppercase">
          {t.guideLabel} · {category}
        </p>

        <h1 className="font-heading balance mt-5 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="balance mt-5 max-w-2xl text-lg leading-relaxed text-white/70">{summary}</p>

        <div className="mt-7 flex flex-wrap items-center gap-3 text-sm text-white/60">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white/80">
            {initials}
          </span>
          <span>
            {author} ({authorRole})
          </span>
          <span aria-hidden className="text-white/30">
            ·
          </span>
          <span>
            {t.reviewedBy} {reviewedBy}
          </span>
          <span aria-hidden className="text-white/30">
            ·
          </span>
          <span>
            {t.lastReviewed} {formatDate(reviewed, locale)}
          </span>
          <span aria-hidden className="text-white/30">
            ·
          </span>
          <span>
            {readingTime} {t.minRead}
          </span>
        </div>
      </Container>
    </section>
  );
}
