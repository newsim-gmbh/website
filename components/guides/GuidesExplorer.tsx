"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import { Container } from "@/components/Container";
import { GuideCard } from "./GuideCard";
import { useLocale } from "@/lib/i18n/context";
import { useStrings } from "@/lib/i18n/strings";

export interface ExplorerGuide {
  slug: string;
  title: string;
  summary: string;
  category: string;
  readingTime: number;
  faqText: string;
}

export function GuidesExplorer({
  guides,
  categories,
  popular,
  searchPlaceholder,
  heading,
  subheading,
}: {
  guides: ExplorerGuide[];
  categories: string[];
  popular: [string, string][];
  searchPlaceholder: string;
  heading: string;
  subheading: string;
}) {
  const { locale } = useLocale();
  const t = useStrings().guides;
  const allCategory = categories[0];
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(allCategory);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return guides.filter((g) => {
      const matchesCategory = activeCategory === allCategory || g.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = `${g.title} ${g.summary} ${g.faqText}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [guides, query, activeCategory, allCategory]);

  return (
    <>
      <div className="bg-dark pb-16 text-white sm:pb-20">
        <Container>
          <div className="max-w-xl">
            <label htmlFor="guides-search" className="sr-only">
              {t.searchAriaLabel}
            </label>
            <div className="relative">
              <svg
                viewBox="0 0 24 24"
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-white/40"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <input
                id="guides-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full rounded-full border border-white/15 bg-white/5 py-3.5 pr-5 pl-11 text-sm text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {popular.map(([label, slug]) => (
                <button
                  key={slug}
                  type="button"
                  onClick={() => {
                    setQuery(label);
                    setActiveCategory(allCategory);
                    document.getElementById("alle-guides")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70 transition-colors hover:border-white/30 hover:text-white"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </Container>
      </div>

      <section id="alle-guides" className="bg-background py-16 sm:py-20">
        <Container>
          <p className="text-sm font-medium tracking-wide text-primary-ink uppercase">{heading}</p>
          <h2 className="font-heading mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{subheading}</h2>

          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={clsx(
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                  activeCategory === cat
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-surface text-ink-soft hover:border-ink/30"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {filtered.length > 0 ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((g) => (
                <GuideCard key={g.slug} guide={g} locale={locale} />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-ink-soft">{t.noSearchResults}</p>
          )}
        </Container>
      </section>
    </>
  );
}
