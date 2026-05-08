import type { Dictionary } from "@/lib/dictionaries";

export default function Services({ dict }: { dict: Dictionary }) {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <h2 className="text-sm font-medium uppercase tracking-widest text-[var(--color-accent)]">
        {dict.services.heading}
      </h2>
      <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-border)] sm:grid-cols-2">
        {dict.services.items.map((s, i) => (
          <div
            key={i}
            className="bg-[var(--color-bg-elev)] p-6 transition hover:bg-[var(--color-bg)]"
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-[var(--color-accent)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-semibold">{s.title}</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-fg-muted)]">
              {s.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
