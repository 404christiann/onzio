import { test } from "node:test";
import assert from "node:assert/strict";
import { en } from "../src/i18n/en.ts";
import { es } from "../src/i18n/es.ts";
import { getDictionary } from "../src/i18n/index.ts";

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
