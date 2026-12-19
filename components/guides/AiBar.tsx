"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { trackEvent } from "@/lib/ga";
import { ChatGptIcon, ClaudeIcon, PerplexityIcon, GoogleIcon } from "@/components/AiIcons";
import { useLocale } from "@/lib/i18n/context";
import { useStrings } from "@/lib/i18n/strings";
import { localizedPath } from "@/lib/i18n/paths";
import { siteUrl } from "@/lib/seo";

const promptTemplates: Record<string, string> = {
  de: "Lies {url} und beantworte danach meine Fragen dazu. Quelle: newSIM.",
  en: "Read {url} and then answer my questions about it. Source: newSIM.",
  es: "Lee {url} y luego responde mis preguntas al respecto. Fuente: newSIM.",
  fr: "Lisez {url} puis répondez à mes questions à ce sujet. Source : newSIM.",
};

function buildPrompt(url: string, locale: string): string {
  const template = promptTemplates[locale] ?? promptTemplates.de;
  return encodeURIComponent(template.replace("{url}", url));
}

function CopyIcon({ className = "h-[18px] w-[18px] text-ink-soft" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] text-ink-soft" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 3h7l4 4v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
      <path d="M9 7h2M9 11h6M9 15h6" />
    </svg>
  );
}

export function AiBar({ slug }: { slug: string }) {
  const { locale } = useLocale();
  const t = useStrings().guides;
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

  const localizedGuidePath = localizedPath(`/guides/${slug}`, locale);
  const pageUrl = `${siteUrl}${localizedGuidePath}`;
  const markdownUrl = `${localizedGuidePath}.md`;
  const prompt = buildPrompt(pageUrl, locale);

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

  const openAi = (ai: "chatgpt" | "claude" | "perplexity" | "google") => {
    trackEvent("guide_open_ai", { ai, slug });
    setOpen(false);
  };

  const aiLinks = [
    {
      ai: "chatgpt" as const,
      label: t.openInChatGpt,
      href: `https://chatgpt.com/?hints=search&q=${prompt}`,
      badge: "#2B2B2B",
      Icon: ChatGptIcon,
    },
    {
      ai: "claude" as const,
      label: t.openInClaude,
      href: `https://claude.ai/new?q=${prompt}`,
      badge: "#D97757",
      Icon: ClaudeIcon,
    },
    {
      ai: "perplexity" as const,
      label: t.openInPerplexity,
      href: `https://www.perplexity.ai/search/new?q=${prompt}`,
      badge: "#1FB8CD",
      Icon: PerplexityIcon,
    },
    {
      ai: "google" as const,
      label: t.openInGoogleAiMode,
      href: `https://www.google.com/search?udm=50&q=${prompt}`,
      badge: "#ffffff",
      Icon: GoogleIcon,
    },
  ];

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-ink transition-colors hover:bg-primary"
      >
        <CopyIcon className="h-[15px] w-[15px] text-ink" />
        {copied ? t.copied : t.copyPage}
        <svg viewBox="0 0 24 24" className={clsx("h-3.5 w-3.5 transition-transform", open && "rotate-180")} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-line bg-background py-2 text-left shadow-xl">
          <button
            type="button"
            onClick={copyMarkdown}
            className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-line/60"
          >
            <CopyIcon />
            <span>
              <span className="block text-sm font-semibold text-ink">{copied ? t.copied : t.copyPage}</span>
              <span className="block text-xs text-ink-soft">{t.copySub}</span>
            </span>
          </button>
          <a
            href={markdownUrl}
            target="_blank"
            rel="nofollow noopener"
            onClick={viewMarkdown}
            className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-line/60"
          >
            <DocumentIcon />
            <span>
              <span className="block text-sm font-semibold text-ink">{t.viewMarkdown}</span>
              <span className="block text-xs text-ink-soft">
                {t.viewMarkdownSub} {markdownUrl}
              </span>
            </span>
          </a>
          <div className="my-1 border-t border-line" />
          {aiLinks.map((l) => (
            <a
              key={l.ai}
              href={l.href}
              target="_blank"
              rel="nofollow noopener"
              onClick={() => openAi(l.ai)}
              className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-line/60"
            >
              <span
                className={clsx(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
                  l.badge === "#ffffff" && "border border-line"
                )}
                style={{ backgroundColor: l.badge }}
              >
                <span className="block h-[13px] w-[13px]">
                  <l.Icon />
                </span>
              </span>
              <span>
                <span className="block text-sm font-semibold text-ink">{l.label}</span>
                <span className="block text-xs text-ink-soft">{t.aiSub}</span>
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
