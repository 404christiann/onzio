export const locales = ["en", "es"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

export function localePath(locale: Locale): string {
  return locale === "en" ? "/" : "/es";
}

/** hreflang URLs for the homepage. `siteUrl` has no trailing slash. */
export function alternateLanguages(siteUrl: string): Record<string, string> {
  return {
    en: `${siteUrl}/`,
    es: `${siteUrl}/es`,
    "x-default": `${siteUrl}/`,
  };
}

export function sitemapEntries(siteUrl: string): Array<{ url: string; alternates: { languages: Record<string, string> } }> {
  return [
    { url: `${siteUrl}/`, alternates: { languages: alternateLanguages(siteUrl) } },
    { url: `${siteUrl}/es`, alternates: { languages: alternateLanguages(siteUrl) } },
  ];
}
