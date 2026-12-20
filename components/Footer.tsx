"use client";

import Link from "next/link";
import clsx from "clsx";
import { LocalizedLink } from "./LocalizedLink";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { companyLegal } from "@/lib/content";
import { useLocale } from "@/lib/i18n/context";
import { useStrings } from "@/lib/i18n/strings";
import { basePath } from "@/lib/basePath";
import { trackEvent } from "@/lib/ga";
import { ChatGptIcon, ClaudeIcon, PerplexityIcon, GoogleIcon } from "./AiIcons";

export function Footer() {
  const { content } = useLocale();
  const { site, mainNav, contacts } = content;
  const t = useStrings().footer;
  const sitePrompt = encodeURIComponent(t.askAiPrompt);
  const siteAiLinks = [
    { ai: "chatgpt" as const, label: "ChatGPT", href: `https://chatgpt.com/?q=${sitePrompt}`, badge: "#2B2B2B", Icon: ChatGptIcon },
    { ai: "claude" as const, label: "Claude", href: `https://claude.ai/new?q=${sitePrompt}`, badge: "#D97757", Icon: ClaudeIcon },
    { ai: "perplexity" as const, label: "Perplexity", href: `https://www.perplexity.ai/search/new?q=${sitePrompt}`, badge: "#1FB8CD", Icon: PerplexityIcon },
    { ai: "google" as const, label: "Google AI Mode", href: `https://www.google.com/search?udm=50&q=${sitePrompt}`, badge: "#ffffff", Icon: GoogleIcon },
  ];
  return (
    <footer className="border-t border-dark-line bg-dark text-white">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr_1fr_1fr]">
          <div>
            <Logo className="h-14 w-auto" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              {site.legalName} · Mobile as a Service · {site.locations}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://www.instagram.com/newsimgmbh/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="newSIM auf Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-white/30 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                  <path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/newsim-gmbh/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="newSIM auf LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-white/30 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                  <rect x="2" y="2" width="20" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <rect x="6.2" y="10" width="2.3" height="7.4" />
                  <circle cx="7.35" cy="6.9" r="1.35" />
                  <path d="M11.3 17.4v-7.4h2.2v1.02c.5-.73 1.33-1.22 2.37-1.22 1.77 0 2.93 1.17 2.93 3.3v4.3h-2.3v-3.95c0-1.02-.46-1.63-1.36-1.63-.86 0-1.44.59-1.64 1.3-.07.22-.1.47-.1.73v3.55z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-white/40 uppercase tracking-wide">{t.pageColumn}</p>
            <ul className="mt-4 space-y-3">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <LocalizedLink href={item.href} className="text-sm text-white/70 hover:text-white">
                    {item.label}
                  </LocalizedLink>
                </li>
              ))}
              <li>
                <LocalizedLink href="/guides" className="text-sm text-white/70 hover:text-white">
                  Guides
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink href="/kontakt" className="text-sm text-white/70 hover:text-white">
                  {t.kontakt}
                </LocalizedLink>
              </li>
              <li>
                <a
                  href={site.loginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-white"
                >
                  {t.login}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium text-white/40 uppercase tracking-wide">{t.brandsColumn}</p>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="https://www.easytel.de"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-white"
                >
                  easyTEL
                </a>
              </li>
              <li>
                <a
                  href="https://onemobile.world"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-white"
                >
                  One Mobile World
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium text-white/40 uppercase tracking-wide">{t.contactColumn}</p>
            <ul className="mt-4 space-y-4">
              {contacts.map((c) => (
                <li key={c.email} className="text-sm">
                  <p className="text-white/90">{c.name}</p>
                  <p className="text-white/50">{c.role}</p>
                  <a href={`mailto:${c.email}`} className="text-white/70 hover:text-white">
                    {c.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-dark-line pt-10">
          <p className="text-sm font-medium text-white/40 uppercase tracking-wide">{t.askAi}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {siteAiLinks.map((l) => (
              <a
                key={l.ai}
                href={l.href}
                target="_blank"
                rel="nofollow noopener"
                aria-label={t.askAiAriaLabel(l.label)}
                onClick={() => trackEvent("site_open_ai", { ai: l.ai })}
                className="flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1.5 pr-4 pl-1.5 text-sm font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white"
              >
                <span
                  className={clsx(
                    "flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full",
                    l.badge === "#ffffff" && "border border-white/20"
                  )}
                  style={{ backgroundColor: l.badge }}
                >
                  <span className="block h-[13px] w-[13px]">
                    <l.Icon />
                  </span>
                </span>
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-8 border-t border-dark-line pt-8 text-xs leading-relaxed text-white/50 sm:grid-cols-3">
          <div>
            <p className="text-white/70">{companyLegal.left.heading}</p>
            {companyLegal.left.lines.map((line, i) => (line ? <p key={i}>{line}</p> : <br key={i} />))}
          </div>
          <div>
            <p className="text-white/70">{companyLegal.right.heading}</p>
            {companyLegal.right.lines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
          <div className="flex items-start gap-3 sm:justify-end">
            <div className="inline-flex w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-2 shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${basePath}/BMWi_Fz_2021_WebSVG_de.svg`}
                alt={t.fundingAlt}
                width={172}
                height={175}
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
              />
            </div>
            <div className="inline-flex w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-2 shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${basePath}/breko-eg-guetesiegel.webp`}
                alt={t.brekoAlt}
                width={400}
                height={400}
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-dark-line pt-8 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. {t.rightsReserved}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/impressum" className="hover:text-white/70">
              {t.impressum}
            </Link>
            <Link href="/datenschutz" className="hover:text-white/70">
              {t.datenschutz}
            </Link>
            <p>{site.domain}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
