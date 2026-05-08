import type { Dictionary } from "@/lib/dictionaries";

export default function Stack({ dict }: { dict: Dictionary }) {
  return (
    <section id="stack" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <h2 className="text-sm font-medium uppercase tracking-widest text-[var(--color-accent)]">
        {dict.stack.heading}
      </h2>
      <ul className="mt-8 flex flex-wrap gap-2">
        {dict.stack.items.map((tool) => (
          <li
            key={tool}
            className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg-elev)] px-3 py-1.5 text-sm text-[var(--color-fg-muted)]"
          >
            {tool}
          </li>
        ))}
      </ul>
    </section>
  );
}
