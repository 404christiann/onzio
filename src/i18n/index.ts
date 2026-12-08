import { en } from "./en.ts";
import { es } from "./es.ts";
import type { Locale } from "./locales.ts";
import type { Dictionary } from "./types.ts";

const dictionaries: Record<Locale, Dictionary> = { en, es };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export { alternateLanguages, defaultLocale, isLocale, localePath, locales, sitemapEntries } from "./locales.ts";
export type { Locale } from "./locales.ts";
export type { Dictionary } from "./types.ts";
