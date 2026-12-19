import { LocalizedLink as Link } from "@/components/LocalizedLink";
import { TableOfContents } from "./TableOfContents";
import type { GuideCta, TocEntry } from "@/lib/guides";
import { strings } from "@/lib/i18n/strings";
import type { Locale } from "@/lib/i18n/config";

export function GuideSidebar({ toc, cta, locale = "de" }: { toc: TocEntry[]; cta: GuideCta; locale?: Locale }) {
  const t = strings[locale].guides;
  return (
    <aside className="lg:sticky lg:top-28 lg:w-[280px] lg:shrink-0 lg:self-start">
      <TableOfContents toc={toc} />

      <div className="card-dark-gradient mt-6 rounded-2xl border border-dark-line p-5 text-white">
        <p className="text-xs font-semibold tracking-wide text-primary uppercase">{t.nextStep}</p>
        <p className="font-heading mt-2 font-bold">{cta.title}</p>
        <p className="mt-1.5 text-sm text-white/70">{cta.text}</p>
        <Link
          href={cta.href}
          className="font-heading mt-4 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-white"
        >
          {cta.button}
        </Link>
      </div>
    </aside>
  );
}
