import type { Dictionary } from "@/lib/dictionaries";

export default function About({ dict }: { dict: Dictionary }) {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <h2 className="text-sm font-medium uppercase tracking-widest text-[var(--color-accent)]">
        {dict.about.heading}
      </h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {dict.about.body.map((para, i) => (
          <p
            key={i}
            className="text-base leading-relaxed text-[var(--color-fg-muted)]"
          >
            {para}
          </p>
        ))}
      </div>
    </section>
  );
}
