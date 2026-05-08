import LangToggle from "./LangToggle";
import type { Dictionary, Locale } from "@/lib/dictionaries";

export default function Nav({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const items = [
    { href: "#about", label: dict.nav.about },
    { href: "#ventures", label: dict.nav.ventures },
    { href: "#services", label: dict.nav.services },
    { href: "#stack", label: dict.nav.stack },
    { href: "#contact", label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)]/60 bg-[var(--color-bg)]/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a
          href={`/${locale}`}
          className="font-semibold tracking-tight text-[var(--color-fg)]"
        >
          {dict.hero.name}
          <span className="text-[var(--color-accent)]">.</span>
        </a>

        <nav className="hidden items-center gap-6 text-sm text-[var(--color-fg-muted)] md:flex">
          {items.map((it) => (
            <a
              key={it.href}
              href={it.href}
              className="transition hover:text-[var(--color-fg)]"
            >
              {it.label}
            </a>
          ))}
        </nav>

        <LangToggle locale={locale} label={dict.nav.switchTo} />
      </div>
    </header>
  );
}
