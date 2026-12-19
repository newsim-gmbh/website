"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import type { TocEntry } from "@/lib/guides";
import { useStrings } from "@/lib/i18n/strings";

const FAQ_ID = "haeufige-fragen";

export function TableOfContents({ toc }: { toc: TocEntry[] }) {
  const t = useStrings().guides;
  const entries = [...toc, { id: FAQ_ID, text: t.faqHeading }];
  const [activeId, setActiveId] = useState<string>(entries[0]?.id ?? "");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const headingEls = entries
      .map((e) => document.getElementById(e.id))
      .filter((el): el is HTMLElement => el !== null);
    if (headingEls.length === 0) return;

    const observer = new IntersectionObserver(
      (observed) => {
        const visible = observed.filter((o) => o.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-120px 0px -70% 0px", threshold: 0 }
    );
    headingEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const jumpTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  };

  const list = (
    <ul className="space-y-0.5 border-l border-line pl-4">
      {entries.map((entry) => (
        <li key={entry.id}>
          <a
            href={`#${entry.id}`}
            onClick={jumpTo(entry.id)}
            className={clsx(
              "-ml-px block border-l-2 py-1.5 pl-4 text-sm transition-colors",
              activeId === entry.id ? "border-ink font-semibold text-ink" : "border-transparent text-ink-soft hover:text-ink"
            )}
          >
            {entry.text}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      {/* Mobil: aufklappbare Leiste oben */}
      <div className="mb-6 rounded-2xl border border-line bg-surface lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-ink"
        >
          {t.onThisPage}
          <svg viewBox="0 0 24 24" className={clsx("h-4 w-4 transition-transform", mobileOpen && "rotate-180")} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
        {mobileOpen && <div className="px-4 pb-4">{list}</div>}
      </div>

      {/* Desktop: linke Spalte (Stickiness übernimmt die umgebende Sidebar) */}
      <div className="hidden lg:block">
        <p className="mb-3 text-sm font-semibold text-ink">{t.onThisPage}</p>
        {list}
      </div>
    </>
  );
}
