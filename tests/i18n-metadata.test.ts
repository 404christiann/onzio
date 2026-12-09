import { test } from "node:test";
import assert from "node:assert/strict";
import { alternateLanguages, sitemapEntries } from "../src/i18n/locales.ts";
import { buildHomeMetadata, buildLayoutMetadata } from "../src/i18n/metadata.ts";
import { siteUrl } from "../src/lib/site-url.ts";

// The parent's resolved metadata, as the layout hands it to the homepage.
const inherited = {
  openGraph: { images: [{ url: new URL("https://onziofutbol.com/opengraph-image.png?abc"), width: 1200, height: 630 }] },
  twitter: { images: [{ url: new URL("https://onziofutbol.com/twitter-image.png?abc") }] },
} as unknown as Parameters<typeof buildHomeMetadata>[1];

test("homepage canonical is absolute and each locale points at itself", () => {
  assert.equal(buildHomeMetadata("en").alternates?.canonical, `${siteUrl}/`);
  assert.equal(buildHomeMetadata("es").alternates?.canonical, `${siteUrl}/es`);
});

test("homepage hreflang is reciprocal and shared with the sitemap", () => {
  for (const locale of ["en", "es"] as const) {
    const languages = buildHomeMetadata(locale).alternates?.languages;
    assert.deepEqual(languages, alternateLanguages(siteUrl));
    assert.equal(languages?.["x-default"], languages?.en);
    for (const entry of sitemapEntries(siteUrl)) assert.deepEqual(entry.alternates.languages, languages);
  }
});

test("homepage openGraph has url and locales", () => {
  const en = buildHomeMetadata("en").openGraph;
  const es = buildHomeMetadata("es").openGraph;
  assert.equal(en?.url, `${siteUrl}/`);
  assert.equal(en?.locale, "en_US");
  assert.deepEqual(en?.alternateLocale, ["es_US"]);
  assert.equal(es?.url, `${siteUrl}/es`);
  assert.equal(es?.locale, "es_US");
  assert.deepEqual(es?.alternateLocale, ["en_US"]);
});

test("homepage openGraph keeps the layout's fields, including inherited images", () => {
  for (const locale of ["en", "es"] as const) {
    const home = buildHomeMetadata(locale, inherited).openGraph;
    const layout = buildLayoutMetadata(locale, inherited).openGraph;
    const images = Array.isArray(home?.images) ? home.images : home?.images ? [home.images] : [];
    assert.equal(images.length, 1);
    const homeFields = (home ?? {}) as Record<string, unknown>;
    const layoutFields = (layout ?? {}) as Record<string, unknown>;
    for (const key of ["title", "description", "type", "siteName", "images"]) {
      assert.deepEqual(homeFields[key], layoutFields[key], key);
    }
  }
});

test("layout metadata has no canonical, hreflang or og:url, so other pages do not inherit them", () => {
  for (const locale of ["en", "es"] as const) {
    const layout = buildLayoutMetadata(locale, inherited);
    assert.equal("alternates" in layout, false);
    assert.equal(layout.openGraph !== null && layout.openGraph !== undefined && "url" in layout.openGraph, false);
    assert.equal(layout.openGraph !== null && layout.openGraph !== undefined && "locale" in layout.openGraph, false);
  }
});

test("layout metadata keeps metadataBase, title, description and twitter", () => {
  const layout = buildLayoutMetadata("es", inherited);
  assert.equal(String(layout.metadataBase), String(new URL(siteUrl)));
  assert.ok(layout.title);
  assert.ok(layout.description);
  assert.equal((layout.twitter as { card?: string } | null | undefined)?.card, "summary_large_image");
});
