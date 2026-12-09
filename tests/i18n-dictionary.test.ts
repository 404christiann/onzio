import { test } from "node:test";
import assert from "node:assert/strict";
import { en } from "../src/i18n/en.ts";
import { es } from "../src/i18n/es.ts";
import { getDictionary } from "../src/i18n/index.ts";
import { contactInterestLabels, contactInterests, legacyContactInterests } from "../src/lib/contact.ts";

/** Every string leaf with its path, e.g. ["faq.items.0.question", "..."]. */
function leaves(value: unknown, path = ""): Array<[string, string]> {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((item, index) => leaves(item, `${path}.${index}`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) => leaves(item, path ? `${path}.${key}` : key));
  }
  throw new Error(`Unexpected ${typeof value} at ${path}`);
}

/** The shape of a value: keys (sorted), array lengths, and "string" leaves. */
function shape(value: unknown): unknown {
  if (typeof value === "string") return "string";
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, shape((value as Record<string, unknown>)[key])]));
  }
  return typeof value;
}

test("en and es have the same keys and array lengths", () => {
  assert.deepEqual(shape(es), shape(en));
});

test("no dictionary has empty strings", () => {
  for (const [name, dict] of [["en", en], ["es", es]] as const) {
    for (const [path, text] of leaves(dict)) {
      assert.notEqual(text.trim(), "", `${name}.${path} is empty`);
    }
  }
});

test("every {placeholder} in en also appears in es", () => {
  const esText = new Map(leaves(es));
  for (const [path, text] of leaves(en)) {
    for (const token of text.match(/\{[^{}]+\}/g) ?? []) {
      assert.ok(esText.get(path)?.includes(token), `es.${path} is missing ${token}`);
    }
  }
});

test("es is translated where it matters", () => {
  assert.notEqual(es.hero.titleLead, en.hero.titleLead);
  assert.notEqual(es.hero.titleEmphasis, en.hero.titleEmphasis);
  assert.notEqual(es.hero.copy, en.hero.copy);
  es.faq.items.forEach((item, index) => {
    assert.notEqual(item.question, en.faq.items[index]!.question, `faq.items.${index}.question`);
  });
  for (const key of ["nameLabel", "emailLabel", "phoneLabel", "interestLegend", "submit"] as const) {
    assert.notEqual(es.contact.form[key], en.contact.form[key], `contact.form.${key}`);
  }
});

test("getDictionary returns each locale's dictionary", () => {
  assert.equal(getDictionary("en"), en);
  assert.equal(getDictionary("es"), es);
});

test("the chrome copy exists in both locales: header links, book call, footer columns and privacy page", () => {
  for (const dict of [en, es]) {
    assert.deepEqual(Object.keys(dict.header.links), ["teams", "leagues", "pricing", "faq"]);
    for (const text of [
      dict.header.bookCall,
      dict.footer.exploreHeading,
      dict.footer.contact,
      dict.footer.seeItLiveHeading,
      dict.footer.roseCityFc,
      dict.footer.reel,
      dict.footer.opensInNewTab,
      dict.footer.legalHeading,
      dict.footer.privacyChoices,
      dict.privacyChoices.metaTitle,
      dict.privacyChoices.title,
    ]) {
      assert.ok(text.trim().length > 0);
    }
  }
  assert.equal(en.header.bookCall, "Book a call");
});

test("the footer copyright and the privacy status line keep their placeholders", () => {
  for (const dict of [en, es]) {
    assert.ok(dict.footer.copyright.includes("{year}"));
    assert.ok(dict.privacyChoices.toggle.statusLine.includes("{status}"));
  }
});

test("the chrome and privacy copy is translated", () => {
  for (const [path, pick] of [
    ["header.bookCall", (d: typeof en) => d.header.bookCall],
    ["header.links.teams", (d: typeof en) => d.header.links.teams],
    ["header.links.leagues", (d: typeof en) => d.header.links.leagues],
    ["footer.exploreHeading", (d: typeof en) => d.footer.exploreHeading],
    ["footer.seeItLiveHeading", (d: typeof en) => d.footer.seeItLiveHeading],
    ["footer.reel", (d: typeof en) => d.footer.reel],
    ["privacyChoices.title", (d: typeof en) => d.privacyChoices.title],
    ["privacyChoices.intro", (d: typeof en) => d.privacyChoices.intro],
    ["privacyChoices.toggle.optOutButton", (d: typeof en) => d.privacyChoices.toggle.optOutButton],
  ] as const) {
    assert.notEqual(pick(es), pick(en), path);
  }
});

// Brand rules for the header, footer and privacy copy: no em or en dashes, and
// "team", never "club".
test("header, footer and privacy copy has no dashes and never says club", () => {
  for (const [name, dict] of [["en", en], ["es", es]] as const) {
    const parts = { header: dict.header, footer: dict.footer, privacyChoices: dict.privacyChoices };
    for (const [path, text] of leaves(parts)) {
      assert.doesNotMatch(text, /[\u2013\u2014]/, `${name}.${path} has an em or en dash`);
      assert.doesNotMatch(text, /\bclub(s)?\b/i, `${name}.${path} says club`);
    }
  }
});

// The same brand rules for the copy that is new with the Teams and Leagues
// work: the page dictionaries, the reel placeholder and the contact options.
// The older homepage copy still says club in places; the homepage rewrite
// removes that. "Futbol Club" is a proper name (Rose City Futbol Club).
function brandRuleLeaves(dict: typeof en): Array<[string, string]> {
  const interests = Object.fromEntries(contactInterests.map(({ value }) => [value, dict.contact.form.interests[value]]));
  return leaves({ teams: dict.teams, leagues: dict.leagues, reelSlot: dict.reelSlot, interests });
}

test("teams, leagues, reel placeholder and contact option copy has no dashes and never says club", () => {
  for (const [name, dict] of [["en", en], ["es", es]] as const) {
    for (const [path, text] of brandRuleLeaves(dict)) {
      assert.doesNotMatch(text, /[–—]/, `${name}.${path} has an em or en dash`);
      assert.doesNotMatch(text.replace(/\bFutbol Club\b/gi, ""), /\bclub(e?s)?\b/i, `${name}.${path} says club`);
    }
  }
});

test("neither dictionary promises anything is coming soon", () => {
  for (const [name, dict] of [["en", en], ["es", es]] as const) {
    for (const [path, text] of leaves(dict)) {
      assert.doesNotMatch(text, /coming soon|pr[oó]ximamente/i, `${name}.${path} says coming soon`);
    }
  }
});

test("the new dictionary sections exist and es differs from en", () => {
  for (const key of ["teams", "leagues"] as const) {
    assert.ok(en[key].meta.title.trim().length > 0, `en.${key}.meta.title`);
    assert.notEqual(es[key].meta.title, en[key].meta.title, `${key}.meta.title`);
    assert.notEqual(es[key].meta.description, en[key].meta.description, `${key}.meta.description`);
  }
  assert.equal(getDictionary("en").teams, en.teams);
  assert.equal(getDictionary("es").leagues, es.leagues);
  assert.equal(en.reelSlot.placeholder, "Reel clip placeholder");
  assert.notEqual(es.reelSlot.placeholder, en.reelSlot.placeholder);
});

test("the form shows the four current interests and each has a label in both locales", () => {
  assert.deepEqual(
    contactInterests.map((interest) => interest.value),
    ["team-portal", "league-portal", "registration-forms", "something-else"],
  );
  for (const dict of [en, es]) {
    assert.deepEqual(Object.keys(dict.contact.form.interests).sort(), contactInterests.map((interest) => interest.value).sort());
  }
  assert.equal(en.contact.form.interests["team-portal"], "Team website and portal");
  assert.equal(es.contact.form.interests["league-portal"], "Página web y portal de la liga");
  assert.notEqual(es.contact.form.interests["registration-forms"], en.contact.form.interests["registration-forms"]);
});

test("every interest, shown or legacy, resolves to an email label", () => {
  for (const { value } of [...contactInterests, ...legacyContactInterests]) {
    assert.ok(Object.hasOwn(contactInterestLabels, value), `${value} has no label`);
    assert.ok(contactInterestLabels[value].trim().length > 0, `${value} has an empty label`);
  }
  assert.deepEqual(legacyContactInterests.map((interest) => interest.value), ["new-club-website", "replace-club-website", "learn-about-onzio"]);
  const shown: readonly string[] = contactInterests.map((interest) => interest.value);
  for (const legacy of legacyContactInterests) {
    assert.ok(!shown.includes(legacy.value), `${legacy.value} is both shown and legacy`);
  }
});
