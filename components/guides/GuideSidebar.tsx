import { LocalizedLink as Link } from "@/components/LocalizedLink";
import { TableOfContents } from "./TableOfContents";
import type { GuideCta, TocEntry } from "@/lib/guides";

const PRODUCT_LABELS: Record<string, string> = {
  "/produkte": "Alle Modelle im Überblick",
  "/produkte/branded-reseller": "Branded Reseller",
  "/produkte/white-label-reseller": "White Label Reseller",
  "/produkte/white-label-mvne": "White Label MVNE Plattform",
  "/developer/telnology": "Telnology®-Plattform",
  "/consulting/g2m-strategie-mvno": "G2M-Strategieberatung",
  "/eigenmarken": "Eigenmarken",
  "/markenbaukasten": "Markenbaukasten",
};

export function GuideSidebar({ toc, cta, productLinks }: { toc: TocEntry[]; cta: GuideCta; productLinks: string[] }) {
  return (
    <aside className="lg:sticky lg:top-28 lg:w-[280px] lg:shrink-0 lg:self-start">
      <TableOfContents toc={toc} />

      <div className="mt-6 space-y-4">
        <div className="card-dark-gradient rounded-2xl border border-dark-line p-5 text-white">
          <p className="text-xs font-semibold tracking-wide text-primary uppercase">Nächster Schritt</p>
          <p className="font-heading mt-2 font-bold">{cta.title}</p>
          <p className="mt-1.5 text-sm text-white/70">{cta.text}</p>
          <Link
            href={cta.href}
            className="font-heading mt-4 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-white"
          >
            {cta.button}
          </Link>
        </div>

        {productLinks.length > 0 && (
          <div className="rounded-2xl border border-line bg-surface p-5">
            <p className="font-heading text-sm font-bold text-ink">Passende Produkte</p>
            <ul className="mt-3 space-y-2">
              {productLinks.map((href) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-primary-ink underline underline-offset-2">
                    {PRODUCT_LABELS[href] ?? href}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="rounded-2xl border border-line bg-surface p-5">
          <p className="font-heading text-sm font-bold text-ink">Markenbaukasten</p>
          <p className="mt-1.5 text-sm text-ink-soft">Modell, Marke, Tarife und Preise in 5 Schritten durchspielen — mit Ertragsrechnung.</p>
          <Link href="/markenbaukasten" className="mt-3 inline-block text-sm font-medium text-primary-ink underline underline-offset-2">
            Jetzt ausprobieren →
          </Link>
        </div>
      </div>
    </aside>
  );
}
