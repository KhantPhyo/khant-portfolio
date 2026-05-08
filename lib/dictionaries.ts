import "server-only";

export type Locale = "en" | "my";

export const locales: Locale[] = ["en", "my"];
export const defaultLocale: Locale = "my";

const dictionaries = {
  en: () => import("@/dictionaries/en.json").then((m) => m.default),
  my: () => import("@/dictionaries/my.json").then((m) => m.default),
} as const;

export type Dictionary = Awaited<ReturnType<typeof dictionaries.en>>;

export const getDictionary = async (locale: Locale): Promise<Dictionary> => {
  const loader = dictionaries[locale] ?? dictionaries[defaultLocale];
  return loader();
};
