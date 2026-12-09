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

// Brand rules for every visible string in both root dictionaries (the homepage
// copy, the chrome, the privacy page and the Teams and Leagues dictionaries
// nested in them): no em or en dashes, and "team", never "club". "Futbol Club"
// is a proper name (Rose City Futbol Club) and stays.
function clubWords(text: string): RegExpMatchArray | null {
  return text.replace(/\bFutbol Club\b/gi, "").match(/\bclub(e?s)?\b/i);
}

test("no string in either root dictionary has an em or en dash", () => {
  for (const [name, dict] of [["en", en], ["es", es]] as const) {
    for (const [path, text] of leaves(dict)) {
      assert.doesNotMatch(text, /[\u2013\u2014]/, `${name}.${path} has an em or en dash`);
    }
  }
});

test("no string in either root dictionary says club, except proper names", () => {
  for (const [name, dict] of [["en", en], ["es", es]] as const) {
    for (const [path, text] of leaves(dict)) {
      assert.equal(clubWords(text), null, `${name}.${path} says club`);
    }
  }
  assert.ok(clubWords("Rose City club") !== null, "the check itself still catches club");
  assert.equal(clubWords("Rose City Futbol Club"), null);
});

test("the contact interest labels sent in the lead email follow the same rules", () => {
  for (const [value, label] of Object.entries(contactInterestLabels)) {
    assert.doesNotMatch(label, /[\u2013\u2014]/, `${value} has an em or en dash`);
    assert.equal(clubWords(label), null, `${value} says club`);
  }
});

test("no copy calls Onzio a website builder", () => {
  for (const [name, dict] of [["en", en], ["es", es]] as const) {
    for (const [path, text] of leaves(dict)) {
      assert.doesNotMatch(text, /website builder|site builder|constructor de (sitios|p[aá]ginas)/i, `${name}.${path} calls Onzio a website builder`);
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

// The homepage's headlines are fixed by the reorganization plan (section 4.1),
// English and Spanish.
test("the homepage headlines match the plan", () => {
  assert.equal(`${en.hero.titleLead} ${en.hero.titleEmphasis}`, "Your team. Your league. One place to run it all online.");
  assert.equal(`${es.hero.titleLead} ${es.hero.titleEmphasis}`, "Tu equipo. Tu liga. Un solo lugar para manejarlo todo en línea.");
  assert.equal(en.hero.bookCall, "Book a 15-minute call");
  assert.equal(es.hero.bookCall, "Agenda una llamada de 15 minutos");
  assert.deepEqual(en.hero.buyers, { team: "I run a team", league: "I run a league" });
  assert.deepEqual(es.hero.buyers, { team: "Dirijo un equipo", league: "Dirijo una liga" });

  assert.equal(en.problem.title, "Your results shouldn't live in a GIF, a PDF or a group text.");
  assert.equal(es.problem.title, "Tus resultados no deberían vivir en un GIF, un PDF o un grupo de WhatsApp.");
  assert.equal(en.choosePath.title, "Built for teams. Built for leagues.");
  assert.equal(es.choosePath.title, "Hecho para equipos. Hecho para ligas.");
  assert.equal(`${en.staffTools.titleLine1} ${en.staffTools.titleLine2}`, "One portal for everything your staff updates.");
  assert.equal(`${es.staffTools.titleLine1} ${es.staffTools.titleLine2}`, "Un solo portal para todo lo que tu staff actualiza.");
  assert.equal(en.proof.title, "See it live: Rose City FC");
  assert.equal(es.proof.title, "Míralo en vivo: Rose City FC");
  assert.equal(en.proof.meta, "Rose City FC · UPSL Premier SoCal North · Pasadena");
  assert.equal(en.proof.siteCta, "See the Rose City site");
  assert.equal(en.proof.reelCta, "Watch the reel");
  assert.equal(en.faq.title, "Questions teams and leagues ask");
  assert.equal(es.faq.title, "Preguntas de equipos y ligas");
  assert.equal(en.contact.title, "Let's talk about your team or league.");
  assert.equal(es.contact.title, "Hablemos de tu equipo o tu liga.");
});

test("the homepage's new copy is translated", () => {
  for (const [path, pick] of [
    ["hero.bookCall", (d: typeof en) => d.hero.bookCall],
    ["hero.buyers.team", (d: typeof en) => d.hero.buyers.team],
    ["problem.title", (d: typeof en) => d.problem.title],
    ["problem.tiles.gif.copy", (d: typeof en) => d.problem.tiles.gif.copy],
    ["choosePath.title", (d: typeof en) => d.choosePath.title],
    ["choosePath.team.link", (d: typeof en) => d.choosePath.team.link],
    ["choosePath.league.points.0", (d: typeof en) => d.choosePath.league.points[0]!],
    ["proof.title", (d: typeof en) => d.proof.title],
    ["proof.body", (d: typeof en) => d.proof.body],
    ["staffTools.titleLine1", (d: typeof en) => d.staffTools.titleLine1],
    ["staffTools.cta", (d: typeof en) => d.staffTools.cta],
    ["faq.title", (d: typeof en) => d.faq.title],
    ["contact.title", (d: typeof en) => d.contact.title],
    ["meta.title", (d: typeof en) => d.meta.title],
    ["meta.description", (d: typeof en) => d.meta.description],
  ] as const) {
    assert.notEqual(pick(es), pick(en), path);
  }
});

test("the FAQ has the league questions in both locales", () => {
  const questions = en.faq.items.map((item) => item.question);
  assert.ok(questions.includes("Can our league update the site ourselves?"));
  assert.ok(questions.includes("Can we run waivers, registration and player ID cards for our whole league?"));
  assert.equal(questions.length, 7);
  assert.equal(es.faq.items.length, 7);
});

test("pricing stays quoted on a call and shows no prices", () => {
  assert.match(en.pricing.copy, /quote it on a short call/);
  assert.match(es.pricing.copy, /cotizaci[oó]n en una llamada/);
  for (const [name, dict] of [["en", en], ["es", es]] as const) {
    for (const [path, text] of leaves({ pricing: dict.pricing, faq: dict.faq })) {
      assert.doesNotMatch(text, /[$€]\s?\d|\d\s?(usd|dollars)/i, `${name}.${path} shows a price`);
    }
  }
});

test("the meta title and description fit a search result", () => {
  for (const dict of [en, es]) {
    assert.ok(dict.meta.title.length <= 70, "meta.title is a sensible length");
    assert.ok(dict.meta.description.length <= 200, "meta.description is a sensible length");
  }
});
