import type { GuideFaq } from "@/lib/guides";

export function FaqAccordion({ items, idPrefix = "faq" }: { items: GuideFaq[]; idPrefix?: string }) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <details
          key={item.q}
          id={i === 0 ? idPrefix : undefined}
          open={i === 0}
          className="group rounded-2xl border border-line bg-surface p-5 sm:p-6"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 marker:content-none">
            <span className="font-heading text-base font-bold text-ink sm:text-lg">{item.q}</span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-line text-lg leading-none text-ink-soft transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
