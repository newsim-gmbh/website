"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { trackEvent } from "@/lib/ga";

function buildPrompt(url: string): string {
  return encodeURIComponent(`Lies ${url} und beantworte danach meine Fragen dazu. Quelle: newSIM.`);
}

export function AiBar({ slug }: { slug: string }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const pageUrl = `https://newsim.de/guides/${slug}`;
  const markdownUrl = `/guides/${slug}.md`;
  const prompt = buildPrompt(pageUrl);

  const copyMarkdown = async () => {
    try {
      const res = await fetch(markdownUrl);
      const text = await res.text();
      await navigator.clipboard.writeText(text);
      setCopied(true);
      trackEvent("guide_copy_markdown", { slug });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Zwischenablage nicht verfügbar — stiller Fehlschlag, Menü bleibt nutzbar.
    }
    setOpen(false);
  };

  const viewMarkdown = () => {
    trackEvent("guide_view_markdown", { slug });
    setOpen(false);
  };

  const openAi = (ai: "chatgpt" | "claude" | "perplexity") => {
    trackEvent("guide_open_ai", { ai, slug });
    setOpen(false);
  };

  const aiLinks = [
    { ai: "chatgpt" as const, label: "In ChatGPT öffnen", href: `https://chatgpt.com/?hints=search&q=${prompt}` },
    { ai: "claude" as const, label: "In Claude öffnen", href: `https://claude.ai/new?q=${prompt}` },
    { ai: "perplexity" as const, label: "In Perplexity öffnen", href: `https://www.perplexity.ai/search/new?q=${prompt}` },
  ];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/80 transition-colors hover:text-white"
      >
        {copied ? "Kopiert" : "Seite kopieren"}
        <svg viewBox="0 0 24 24" className={clsx("h-3.5 w-3.5 transition-transform", open && "rotate-180")} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-2xl border border-line bg-background py-2 text-left shadow-xl">
          <button
            type="button"
            onClick={copyMarkdown}
            className="block w-full px-4 py-2.5 text-left text-sm text-ink-soft transition-colors hover:bg-line/60 hover:text-ink"
          >
            Seite kopieren
          </button>
          <a
            href={markdownUrl}
            target="_blank"
            rel="nofollow noopener"
            onClick={viewMarkdown}
            className="block px-4 py-2.5 text-sm text-ink-soft transition-colors hover:bg-line/60 hover:text-ink"
          >
            Als Markdown anzeigen
          </a>
          <div className="my-1 border-t border-line" />
          {aiLinks.map((l) => (
            <a
              key={l.ai}
              href={l.href}
              target="_blank"
              rel="nofollow noopener"
              onClick={() => openAi(l.ai)}
              className="block px-4 py-2.5 text-sm text-ink-soft transition-colors hover:bg-line/60 hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
