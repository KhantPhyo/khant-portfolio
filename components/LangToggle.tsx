"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/dictionaries";

export default function LangToggle({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const pathname = usePathname();
  const target: Locale = locale === "en" ? "my" : "en";
  const nextHref =
    pathname.replace(/^\/(en|my)(?=\/|$)/, `/${target}`) || `/${target}`;

  return (
    <Link
      href={nextHref}
      className="inline-flex items-center rounded-full border border-[var(--color-border)] px-3 py-1 text-sm text-[var(--color-fg-muted)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-fg)]"
      aria-label={`Switch language to ${target}`}
    >
      {label}
    </Link>
  );
}
