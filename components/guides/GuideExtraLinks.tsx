import { LocalizedLink as Link } from "@/components/LocalizedLink";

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

export function GuideExtraLinks({ productLinks }: { productLinks: string[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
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
  );
}
