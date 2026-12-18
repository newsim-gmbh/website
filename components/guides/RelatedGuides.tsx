import { LocalizedLink as Link } from "@/components/LocalizedLink";
import type { Guide } from "@/lib/guides";

export function RelatedGuides({
  guides,
  title = "Passende Guides",
}: {
  guides: Pick<Guide, "slug" | "title" | "summary">[];
  title?: string;
}) {
  if (guides.length === 0) return null;

  return (
    <div>
      <p className="font-heading text-sm font-bold tracking-wide text-ink-soft uppercase">{title}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-ink/20"
          >
            <p className="font-heading font-bold text-ink group-hover:text-primary-ink">{guide.title}</p>
            <p className="mt-1.5 line-clamp-2 text-sm text-ink-soft">{guide.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
