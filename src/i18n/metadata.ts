import type { Metadata, ResolvedMetadata, Viewport } from "next";
import { defaultLocale, getDictionary, localePath, locales, type Locale } from "@/i18n";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://onziofutbol.com";

export const viewport: Viewport = { themeColor: "#f5f7f4" };

type Inherited = Pick<ResolvedMetadata, "openGraph" | "twitter">;
type ImageUrl = string | URL;

/*
 * There is no app/layout.tsx, so the file-based images in src/app
 * (opengraph-image.png, twitter-image.png) attach to the app root segment,
 * above the locale layouts. Next replaces openGraph/twitter wholesale when a
 * later layout defines them, so the layouts pass the inherited images back in.
 * Next resolved them before metadataBase existed; re-resolve them the way it
 * resolves file-based images: localhost in dev, the deployment URL on Vercel
 * previews, metadataBase otherwise.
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

export function buildMetadata(locale: Locale, inherited?: Inherited): Metadata {
  const { title, description } = getDictionary(locale).meta;
  const ogImages = inheritImages(inherited?.openGraph?.images);
  const twitterImages = inheritImages(inherited?.twitter?.images);
  const languages: Record<string, string> = {};
  for (const language of locales) languages[language] = localePath(language);
  languages["x-default"] = localePath(defaultLocale);

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: localePath(locale),
      languages,
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: localePath(locale),
      siteName: "Onzio",
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(twitterImages ? { images: twitterImages } : {}),
    },
  };
}
