import type { Dictionary } from "@/lib/dictionaries";

export default function Contact({ dict }: { dict: Dictionary }) {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-elev)] p-8 sm:p-12">
        <h2 className="text-sm font-medium uppercase tracking-widest text-[var(--color-accent)]">
          {dict.contact.heading}
        </h2>
        <p className="mt-4 max-w-2xl text-2xl font-semibold leading-snug sm:text-3xl">
          {dict.contact.body}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${dict.contact.email}`}
            className="rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-medium text-[#0b0b0f] transition hover:opacity-90"
          >
            {dict.contact.emailLabel} → {dict.contact.email}
          </a>
        </div>
      </div>
    </section>
  );
}
