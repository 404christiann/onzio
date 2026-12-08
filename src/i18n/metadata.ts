import type { Metadata, ResolvedMetadata, Viewport } from "next";
import { siteUrl } from "../lib/site-url.ts";
import { alternateLanguages, localePath, type Locale } from "./locales.ts";
import { getDictionary } from "./index.ts";

export const viewport: Viewport = { themeColor: "#f5f7f4" };

type Inherited = Pick<ResolvedMetadata, "openGraph" | "twitter">;
type ImageUrl = string | URL;

/** og:locale for each page language. The audience is US clubs, so Spanish is es_US. */
const ogLocale: Record<Locale, string> = { en: "en_US", es: "es_US" };

/*
 * There is no app/layout.tsx, so the file-based images in src/app
 * (opengraph-image.png, twitter-image.png) attach to the app root segment,
 * above the locale layouts. Next replaces openGraph/twitter wholesale when a
 * later segment defines them, so the layouts and homepages pass the inherited
 * images back in. Next resolved them before metadataBase existed; re-resolve
 * them the way it resolves file-based images: localhost in dev, the deployment
 * URL on Vercel previews, metadataBase otherwise.
 */
function keepsResolvedHost(): boolean {
  if (process.env.NODE_ENV === "development") return true;
  return process.env.VERCEL_ENV === "preview" && Boolean(process.env.VERCEL_BRANCH_URL || process.env.VERCEL_URL);
}

function rebase(url: ImageUrl): ImageUrl {
  if (keepsResolvedHost()) return url;
  const parsed = new URL(url, "http://localhost");
  return `${parsed.pathname}${parsed.search}`;
}

function inheritImages<T extends { url: ImageUrl }>(images: ReadonlyArray<ImageUrl | T> | undefined): Array<ImageUrl | T> | undefined {
  if (!images?.length) return undefined;
  return images.map((image) => (typeof image === "string" || image instanceof URL ? rebase(image) : { ...image, url: rebase(image.url) }));
}

function sharedOpenGraph(locale: Locale, inherited?: Inherited) {
  const { title, description } = getDictionary(locale).meta;
  const images = inheritImages(inherited?.openGraph?.images);
  return {
    title,
    description,
    type: "website" as const,
    siteName: "Onzio",
    ...(images ? { images } : {}),
  };
}

/** Metadata every page in a locale's route group shares. No canonical, hreflang or og:url: those are per page. */
export function buildLayoutMetadata(locale: Locale, inherited?: Inherited): Metadata {
  const { title, description } = getDictionary(locale).meta;
  const twitterImages = inheritImages(inherited?.twitter?.images);

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    openGraph: sharedOpenGraph(locale, inherited),
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(twitterImages ? { images: twitterImages } : {}),
    },
  };
}

/**
 * Page-level metadata for a locale's homepage. Metadata merges shallowly, so
 * this openGraph replaces the layout's whole object: it rebuilds the layout's
 * fields (same dictionary text, images from `inherited`, the parent's resolved
 * metadata) and adds url and the locales.
 */
export function buildHomeMetadata(locale: Locale, inherited?: Inherited): Metadata {
  const other: Locale = locale === "en" ? "es" : "en";
  const url = `${siteUrl}${localePath(locale)}`;
  return {
    alternates: {
      canonical: url,
      languages: alternateLanguages(siteUrl),
    },
    openGraph: {
      ...sharedOpenGraph(locale, inherited),
      url,
      locale: ogLocale[locale],
      alternateLocale: [ogLocale[other]],
    },
  };
}
