import type { Dictionary } from "@/lib/dictionaries";

const accents: Record<string, string> = {
  crossnet: "from-sky-500/20 to-sky-500/0",
  genuinefusion: "from-amber-500/20 to-amber-500/0",
  innerworks: "from-emerald-500/20 to-emerald-500/0",
  miin: "from-pink-500/20 to-pink-500/0",
};

export default function Ventures({ dict }: { dict: Dictionary }) {
  return (
    <section id="ventures" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-sm font-medium uppercase tracking-widest text-[var(--color-accent)]">
            {dict.ventures.heading}
          </h2>
          <p className="mt-2 text-2xl font-semibold sm:text-3xl">
            {dict.ventures.subheading}
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {dict.ventures.items.map((v) => {
          const initials = v.name
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();
          const grad = accents[v.id] ?? "from-white/10 to-white/0";
          return (
            <article
              key={v.id}
              className="group relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-elev)] p-6 transition hover:border-[var(--color-accent)]"
            >
              <div
                className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${grad} blur-2xl`}
              />
              <div className="relative flex items-start gap-4">
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] text-lg font-semibold tracking-tight">
                  {initials}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-semibold">{v.name}</h3>
                    <span className="text-xs text-[var(--color-fg-muted)]">
                      {v.kind}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-fg-muted)]">
                    {v.pitch}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
