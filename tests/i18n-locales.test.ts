import { test } from "node:test";
import assert from "node:assert/strict";
import { alternateLanguages, defaultLocale, isLocale, localePath, locales, sitemapEntries } from "../src/i18n/locales.ts";

const siteUrl = "https://example.com";

test("locales are en and es, with en as the default", () => {
  assert.deepEqual([...locales], ["en", "es"]);
  assert.equal(defaultLocale, "en");
});

test("alternateLanguages gives reciprocal en/es URLs with x-default on en", () => {
  const languages = alternateLanguages(siteUrl);
  assert.deepEqual(languages, {
    en: "https://example.com/",
    es: "https://example.com/es",
    "x-default": "https://example.com/",
  });
  assert.equal(languages["x-default"], languages.en);
});

test("sitemapEntries lists exactly / and /es, each with the same alternates and no lastModified", () => {
  const entries = sitemapEntries(siteUrl);
  assert.deepEqual(entries.map((entry) => entry.url), ["https://example.com/", "https://example.com/es"]);
  for (const entry of entries) {
    assert.deepEqual(entry.alternates.languages, alternateLanguages(siteUrl));
    assert.equal("lastModified" in entry, false);
  }
});

test("localePath maps each locale to its homepage", () => {
  assert.equal(localePath("en"), "/");
  assert.equal(localePath("es"), "/es");
});

test("isLocale accepts only supported locales", () => {
  assert.equal(isLocale("en"), true);
  assert.equal(isLocale("es"), true);
  for (const value of ["fr", "EN", "", " es", null, undefined, 1, {}, ["en"]]) {
    assert.equal(isLocale(value), false, `isLocale(${JSON.stringify(value)})`);
  }
});
