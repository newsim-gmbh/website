"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { trackEvent } from "@/lib/ga";

function buildPrompt(url: string): string {
  return encodeURIComponent(`Lies ${url} und beantworte danach meine Fragen dazu. Quelle: newSIM.`);
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] text-ink-soft" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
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

// Generisches Chat-Symbol für ChatGPT — bewusst kein OpenAI-Markenlogo
// (OpenAI hat sein Logo aus offenen Icon-Bibliotheken entfernen lassen).
function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[13px] w-[13px]" fill="none" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12a8 8 0 1 1 3.2 6.4L4 19l1-3.6A7.96 7.96 0 0 1 4 12Z" />
    </svg>
  );
}

// Offizielle Marken-Icons (Pfaddaten aus der Open-Source-Bibliothek simple-icons, MIT-Lizenz).
function ClaudeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[13px] w-[13px]" fill="white">
      <path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" />
    </svg>
  );
}

function PerplexityIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[13px] w-[13px]" fill="white">
      <path d="M22.3977 7.0896h-2.3106V.0676l-7.5094 6.3542V.1577h-1.1554v6.1966L4.4904 0v7.0896H1.6023v10.3976h2.8882V24l6.932-6.3591v6.2005h1.1554v-6.0469l6.9318 6.1807v-6.4879h2.8882V7.0896zm-3.4657-4.531v4.531h-5.355l5.355-4.531zm-13.2862.0676 4.8691 4.4634H5.6458V2.6262zM2.7576 16.332V8.245h7.8476l-6.1149 6.1147v1.9723H2.7576zm2.8882 5.0404v-3.8852h.0001v-2.6488l5.7763-5.7764v7.0111l-5.7764 5.2993zm12.7086.0248-5.7766-5.1509V9.0618l5.7766 5.7766v6.5588zm2.8882-5.0652h-1.733v-1.9723L13.3948 8.245h7.8478v8.087z" />
    </svg>
  );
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
    {
      ai: "chatgpt" as const,
      label: "In ChatGPT öffnen",
      sub: "Fragen zu diesem Guide stellen",
      href: `https://chatgpt.com/?hints=search&q=${prompt}`,
      badge: "#2B2B2B",
      Icon: ChatIcon,
    },
    {
      ai: "claude" as const,
      label: "In Claude öffnen",
      sub: "Fragen zu diesem Guide stellen",
      href: `https://claude.ai/new?q=${prompt}`,
      badge: "#D97757",
      Icon: ClaudeIcon,
    },
    {
      ai: "perplexity" as const,
      label: "In Perplexity öffnen",
      sub: "Fragen zu diesem Guide stellen",
      href: `https://www.perplexity.ai/search/new?q=${prompt}`,
      badge: "#1FB8CD",
      Icon: PerplexityIcon,
    },
  ];

  return (
    <div ref={ref} className="relative shrink-0">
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
        <div className="absolute right-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-line bg-background py-2 text-left shadow-xl">
          <button
            type="button"
            onClick={copyMarkdown}
            className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-line/60"
          >
            <CopyIcon />
            <span>
              <span className="block text-sm font-semibold text-ink">{copied ? "Kopiert" : "Seite kopieren"}</span>
              <span className="block text-xs text-ink-soft">Als Markdown für ChatGPT, Claude &amp; Co.</span>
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
              <span className="block text-sm font-semibold text-ink">Als Markdown anzeigen</span>
              <span className="block text-xs text-ink-soft">Reiner Text unter /guides/{slug}.md</span>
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
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                style={{ backgroundColor: l.badge }}
              >
                <l.Icon />
              </span>
              <span>
                <span className="block text-sm font-semibold text-ink">{l.label}</span>
                <span className="block text-xs text-ink-soft">{l.sub}</span>
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
