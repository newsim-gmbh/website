import { LocalizedLink as Link } from "@/components/LocalizedLink";

export function GuideCard({
  guide,
}: {
  guide: { slug: string; title: string; summary: string; category: string; readingTime: number };
}) {
  return (
    <Link
      href={`/guides/${guide.slug}`}
      className="group flex flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-ink/20"
    >
      <p className="text-xs font-medium tracking-wide text-primary-ink uppercase">{guide.category}</p>
      <p className="font-heading mt-2.5 text-lg font-bold text-ink group-hover:text-primary-ink">{guide.title}</p>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-soft">{guide.summary}</p>
      <p className="mt-4 flex items-center gap-1.5 text-xs text-ink-soft">
        {guide.readingTime} Min. Lesezeit
        <span aria-hidden>·</span>
        <span className="inline-flex items-center gap-1 font-medium text-primary-ink">
          Guide lesen
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </p>
    </Link>
  );
}
