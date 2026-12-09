export const locales = ["en", "es"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

/**
 * Locale-neutral routes. The English page lives at the path itself and the
 * Spanish twin under /es. /teams and /leagues ship in later PRs; they are here
 * so the shared header can mark them current.
 */
export type SitePath = "/" | "/teams" | "/leagues" | "/privacy-choices";

/**
 * Routes that have an EN and an ES page and belong in the sitemap. Add a route
 * here in the PR that creates it.
 */
export const sitemapRoutes: readonly SitePath[] = [
  "/",
  "/teams",
  "/privacy-choices",
  "/leagues",
];

/** A path in a locale: en keeps it as is, es prefixes /es ("/" becomes "/es", "/teams" becomes "/es/teams"). */
export function localePath(locale: Locale, path: string = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) return normalized;
  return normalized === "/" ? "/es" : `/es${normalized}`;
}

/** A section of a page in a locale: "/#pricing" in en, "/es#pricing" in es. */
export function localeHashPath(locale: Locale, hash: string, path: string = "/"): string {
  return `${localePath(locale, path)}#${hash.replace(/^#/, "")}`;
}

/**
 * Link to a homepage section from `current`. On the homepage itself this is a
 * bare "#id", which stays on the same document even when the URL carries a
 * query string (ad landings do), so the click scrolls instead of reloading and
 * firing a second PageView. From any other page it is the localized "/#id".
 */
export function homeSectionHref(locale: Locale, current: SitePath, id: string): string {
  return current === "/" ? `#${id.replace(/^#/, "")}` : localeHashPath(locale, id);
}

/** The logo's link: the top of the page on the homepage (see homeSectionHref), the localized homepage elsewhere. */
export function homeHref(locale: Locale, current: SitePath): string {
  return current === "/" ? "#top" : localePath(locale);
}

/** Absolute URL of `path` in a locale. `siteUrl` has no trailing slash. */
export function localeUrl(siteUrl: string, locale: Locale, path: string = "/"): string {
  return `${siteUrl}${localePath(locale, path)}`;
}

/** hreflang URLs for a page. `siteUrl` has no trailing slash. */
export function alternateLanguages(siteUrl: string, path: string = "/"): Record<string, string> {
  return {
    en: localeUrl(siteUrl, "en", path),
    es: localeUrl(siteUrl, "es", path),
    "x-default": localeUrl(siteUrl, defaultLocale, path),
  };
}

export function sitemapEntries(siteUrl: string): Array<{ url: string; alternates: { languages: Record<string, string> } }> {
  return sitemapRoutes.flatMap((path) => {
    const languages = alternateLanguages(siteUrl, path);
    return locales.map((locale) => ({ url: localeUrl(siteUrl, locale, path), alternates: { languages } }));
  });
}
