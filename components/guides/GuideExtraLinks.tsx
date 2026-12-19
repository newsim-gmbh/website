import { LocalizedLink as Link } from "@/components/LocalizedLink";
import { strings } from "@/lib/i18n/strings";
import type { Locale } from "@/lib/i18n/config";

const PRODUCT_LABELS: Record<Locale, Record<string, string>> = {
  de: {
    "/produkte": "Alle Modelle im Überblick",
    "/produkte/branded-reseller": "Branded Reseller",
    "/produkte/white-label-reseller": "White Label Reseller",
    "/produkte/white-label-mvne": "White Label MVNE Plattform",
    "/developer/telnology": "Telnology®-Plattform",
    "/consulting/g2m-strategie-mvno": "G2M-Strategieberatung",
    "/eigenmarken": "Eigenmarken",
    "/markenbaukasten": "Markenbaukasten",
  },
  en: {
    "/produkte": "All models overview",
    "/produkte/branded-reseller": "Branded Reseller",
    "/produkte/white-label-reseller": "White Label Reseller",
    "/produkte/white-label-mvne": "White Label MVNE Platform",
    "/developer/telnology": "Telnology® platform",
    "/consulting/g2m-strategie-mvno": "G2M strategy consulting",
    "/eigenmarken": "Our brands",
    "/markenbaukasten": "Brand builder",
  },
  es: {
    "/produkte": "Todos los modelos",
    "/produkte/branded-reseller": "Branded Reseller",
    "/produkte/white-label-reseller": "White Label Reseller",
    "/produkte/white-label-mvne": "White Label MVNE Platform",
    "/developer/telnology": "Plataforma Telnology®",
    "/consulting/g2m-strategie-mvno": "Consultoría de estrategia G2M",
    "/eigenmarken": "Nuestras marcas",
    "/markenbaukasten": "Creador de marca",
  },
  fr: {
    "/produkte": "Tous les modèles",
    "/produkte/branded-reseller": "Branded Reseller",
    "/produkte/white-label-reseller": "White Label Reseller",
    "/produkte/white-label-mvne": "White Label MVNE Platform",
    "/developer/telnology": "Plateforme Telnology®",
    "/consulting/g2m-strategie-mvno": "Conseil en stratégie G2M",
    "/eigenmarken": "Nos marques",
    "/markenbaukasten": "Créateur de marque",
  },
};

export function GuideExtraLinks({ productLinks, locale = "de" }: { productLinks: string[]; locale?: Locale }) {
  const t = strings[locale].guides;
  const labels = PRODUCT_LABELS[locale];
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {productLinks.length > 0 && (
        <div className="rounded-2xl border border-line bg-surface p-5">
          <p className="font-heading text-sm font-bold text-ink">{t.relatedProducts}</p>
          <ul className="mt-3 space-y-2">
            {productLinks.map((href) => (
              <li key={href}>
                <Link href={href} className="text-sm text-primary-ink underline underline-offset-2">
                  {labels[href] ?? href}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="rounded-2xl border border-line bg-surface p-5">
        <p className="font-heading text-sm font-bold text-ink">{t.brandBuilderTitle}</p>
        <p className="mt-1.5 text-sm text-ink-soft">{t.brandBuilderText}</p>
        <Link href="/markenbaukasten" className="mt-3 inline-block text-sm font-medium text-primary-ink underline underline-offset-2">
          {t.brandBuilderCta} →
        </Link>
      </div>
    </div>
  );
}
