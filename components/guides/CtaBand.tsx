import { LocalizedLink as Link } from "@/components/LocalizedLink";
import { Container } from "@/components/Container";

export function CtaBand({
  eyebrow,
  title,
  text,
  primary,
  secondary,
}: {
  eyebrow?: string;
  title: string;
  text: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="bg-dark py-16 text-white sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow && <p className="text-sm font-medium tracking-wide text-primary uppercase">{eyebrow}</p>}
          <h2 className="font-heading balance mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
          <p className="balance mt-4 text-white/70">{text}</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={primary.href}
              className="font-heading inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-bold text-ink transition-transform hover:scale-[1.03] hover:bg-primary"
            >
              {primary.label}
            </Link>
            {secondary && (
              <Link
                href={secondary.href}
                className="font-heading inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
