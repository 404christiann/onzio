import { test } from "node:test";
import assert from "node:assert/strict";
import { alternateLanguages, sitemapEntries } from "../src/i18n/locales.ts";
import { buildPageMetadata } from "../src/i18n/metadata.ts";
import { getDictionary } from "../src/i18n/index.ts";
import { siteUrl } from "../src/lib/site-url.ts";

const locales = ["en", "es"] as const;

/** Every string leaf with its path, e.g. ["teams.hero.title", "..."]. */
function leaves(value: unknown, path = ""): Array<[string, string]> {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((item, index) => leaves(item, `${path}.${index}`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) => leaves(item, path ? `${path}.${key}` : key));
  }
  throw new Error(`Unexpected ${typeof value} at ${path}`);
}

test("the sitemap lists /teams and /es/teams, each with en, es and x-default alternates", () => {
  const entries = sitemapEntries(siteUrl);
  const expected = alternateLanguages(siteUrl, "/teams");
  assert.deepEqual(expected, {
    en: `${siteUrl}/teams`,
    es: `${siteUrl}/es/teams`,
    "x-default": `${siteUrl}/teams`,
  });
  for (const url of [`${siteUrl}/teams`, `${siteUrl}/es/teams`]) {
    const entry = entries.find((candidate) => candidate.url === url);
    assert.ok(entry, `${url} is in the sitemap`);
    assert.deepEqual(entry.alternates.languages, expected);
  }
});

test("/teams metadata: each locale's canonical is itself and the hreflang set is reciprocal", () => {
  const canonicals = { en: `${siteUrl}/teams`, es: `${siteUrl}/es/teams` };
  for (const locale of locales) {
    const { title, description } = getDictionary(locale).teams.meta;
    const metadata = buildPageMetadata(locale, "/teams", undefined, { title, description });
    assert.equal(metadata.alternates?.canonical, canonicals[locale]);
    assert.deepEqual(metadata.alternates?.languages, alternateLanguages(siteUrl, "/teams"));
    assert.equal(metadata.alternates?.languages?.["x-default"], canonicals.en);
    assert.equal(metadata.openGraph?.url, canonicals[locale]);
    assert.equal(metadata.title, title);
    assert.equal(metadata.description, description);
  }
});

test("the Teams page has its own title and description in both locales", () => {
  const en = getDictionary("en").teams.meta;
  const es = getDictionary("es").teams.meta;
  assert.notEqual(en.title, getDictionary("en").meta.title);
  assert.notEqual(es.title, en.title);
  assert.notEqual(es.description, en.description);
});

test("the Teams dictionary has no em or en dashes in either locale", () => {
  for (const locale of locales) {
    for (const [path, text] of leaves(getDictionary(locale).teams, "teams")) {
      assert.doesNotMatch(text, /[\u2013\u2014]/, `${locale}.${path} has an em or en dash`);
    }
  }
});

test("the Teams dictionary says team, never club (proper names like Rose City Futbol Club excepted)", () => {
  for (const locale of locales) {
    for (const [path, text] of leaves(getDictionary(locale).teams, "teams")) {
      const withoutNames = text.replace(/Rose City Futbol Club/gi, "");
      assert.doesNotMatch(withoutNames, /\bclub(es)?\b/i, `${locale}.${path} says club`);
    }
  }
});

test("the Teams dictionary never says coming soon", () => {
  for (const locale of locales) {
    for (const [path, text] of leaves(getDictionary(locale).teams, "teams")) {
      assert.doesNotMatch(text, /coming soon|pr[oó]ximamente/i, `${locale}.${path} says coming soon`);
    }
  }
});

test("the Teams page does not call Onzio a website builder", () => {
  for (const locale of locales) {
    for (const [path, text] of leaves(getDictionary(locale).teams, "teams")) {
      assert.doesNotMatch(text, /website builder|site builder|constructor de (sitios|p[aá]ginas)/i, `${locale}.${path}`);
    }
  }
});

test("the Teams page keeps the plan's section headlines", () => {
  const en = getDictionary("en").teams;
  assert.equal(en.hero.title, "A team website your staff can update in minutes.");
  assert.equal(en.hero.cta, "Book a 15-minute call");
  assert.equal(en.teamSite.title, "Your team, your colors, your domain.");
  assert.equal(en.matchDay.title, "Everything for match day on one page.");
  assert.equal(en.scorePosting.title, "Final whistle. Score posted.");
  assert.equal(en.proof.title, "Built for Rose City FC");
  assert.equal(en.proof.meta, "Rose City FC · UPSL Premier SoCal North · Pasadena");
  assert.equal(en.proof.siteCta, "See the Rose City site");
  assert.equal(en.proof.reelCta, "Watch the reel");
  assert.equal(en.leagues.title, "Run a league? See what Onzio does for leagues.");
  assert.equal(en.close.contactTitle, "Let's build your team's home.");

  const es = getDictionary("es").teams;
  assert.equal(es.hero.title, "La página de tu equipo, actualizada por tu staff en minutos.");
  assert.equal(es.hero.cta, "Agenda una llamada de 15 minutos");
  assert.equal(es.teamSite.title, "Tu equipo, tus colores, tu dominio.");
  assert.equal(es.matchDay.title, "Todo lo del día de partido en una página.");
  assert.equal(es.scorePosting.title, "Silbatazo final. Marcador publicado.");
  assert.equal(es.proof.title, "Hecho para Rose City FC");
  assert.equal(es.leagues.title, "¿Diriges una liga? Mira lo que Onzio hace por las ligas.");
  assert.equal(es.close.contactTitle, "Construyamos el hogar de tu equipo.");
});

test("every Teams feature list has the same keys in both locales, in the same order", () => {
  const en = getDictionary("en").teams;
  const es = getDictionary("es").teams;
  assert.deepEqual(es.teamSite.items.map((item) => item.key), en.teamSite.items.map((item) => item.key));
  assert.deepEqual(es.matchDay.items.map((item) => item.key), en.matchDay.items.map((item) => item.key));
  assert.equal(es.scorePosting.steps.length, en.scorePosting.steps.length);
  assert.deepEqual(en.teamSite.items.map((item) => item.key), ["homepage", "roster", "schedule", "tickets", "shop", "news", "sponsors"]);
});
