import { isLocale } from "../../i18n/locales.ts";
import type { Locale, SitePath } from "../../i18n/locales.ts";

/**
 * Which page an event came from. Derived from the locale-neutral SitePath, so
 * /teams and /es/teams are both "teams". "book" joins this list with /book (R6).
 */
export const PAGE_TYPES = ["home", "teams", "leagues", "privacy"] as const;

export type PageType = (typeof PAGE_TYPES)[number];

export function isPageType(value: unknown): value is PageType {
  return typeof value === "string" && (PAGE_TYPES as readonly string[]).includes(value);
}

/** Exhaustive on SitePath: adding a route there fails type-checking until it is mapped here. */
export function pageTypeForPath(path: SitePath): PageType {
  switch (path) {
    case "/":
      return "home";
    case "/teams":
      return "teams";
    case "/leagues":
      return "leagues";
    case "/privacy-choices":
      return "privacy";
    default: {
      const unmapped: never = path;
      throw new Error(`No page_type for ${String(unmapped)}`);
    }
  }
}

/** SitePage renders this on <main>; browser code reads it back with readPageContext. */
export const PAGE_TYPE_ATTRIBUTE = "data-page-type";

/** Spread onto <main>: the page's type, the same on its EN and ES versions. */
export function pageTypeAttributes(path: SitePath): { "data-page-type": PageType } {
  return { [PAGE_TYPE_ATTRIBUTE]: pageTypeForPath(path) };
}

/** The props every browser event carries. A key is left out when the page does not say. */
export type PageContext = { page_type?: PageType; lang?: Locale };

/** Keeps only values this site can produce; anything else is dropped. */
export function parsePageContext(input: { pageType?: unknown; lang?: unknown }): PageContext {
  const context: PageContext = {};
  if (isPageType(input.pageType)) context.page_type = input.pageType;
  if (isLocale(input.lang)) context.lang = input.lang;
  return context;
}

/** The part of `document` readPageContext needs, so tests can pass a stand-in. */
export type PageContextSource = {
  querySelector(selector: string): { getAttribute(name: string): string | null } | null;
  documentElement: { lang?: string } | null;
};

/**
 * page_type comes from the server-rendered <main data-page-type>, lang from
 * <html lang> (both set per route). No pathname parsing.
 */
export function readPageContext(source: PageContextSource | undefined): PageContext {
  try {
    if (!source) return {};
    return parsePageContext({
      pageType: source.querySelector(`[${PAGE_TYPE_ATTRIBUTE}]`)?.getAttribute(PAGE_TYPE_ATTRIBUTE),
      lang: source.documentElement?.lang,
    });
  } catch {
    return {};
  }
}
