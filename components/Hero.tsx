import type { Dictionary } from "@/lib/dictionaries";

export default function Hero({ dict }: { dict: Dictionary }) {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-20%] h-[60vh] w-[80vw] -translate-x-1/2 rounded-full bg-[var(--color-accent-soft)] blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-24 pt-20 sm:px-6 sm:pt-32">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-elev)] px-3 py-1 text-xs uppercase tracking-wider text-[var(--color-fg-muted)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
          {dict.hero.eyebrow}
        </p>

        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
          {dict.hero.name}
          <span className="text-[var(--color-accent)]">.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-fg-muted)] sm:text-xl">
          {dict.hero.tagline}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#ventures"
            className="rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-medium text-[#0b0b0f] transition hover:opacity-90"
          >
            {dict.hero.ctaPrimary}
          </a>
          <a
            href="#contact"
            className="rounded-full border border-[var(--color-border)] px-5 py-2.5 text-sm font-medium text-[var(--color-fg)] transition hover:border-[var(--color-accent)]"
          >
            {dict.hero.ctaSecondary}
          </a>
        </div>
      </div>
    </section>
  );
}
