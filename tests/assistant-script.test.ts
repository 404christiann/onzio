import { test } from "node:test";
import assert from "node:assert/strict";
import { getAssistantDictionary } from "../src/i18n/assistant/index.ts";
import { assistantQuestion, postHogOnlyProperties } from "../src/lib/tracking/posthog-only.ts";

const locales = ["en", "es"] as const;
const audiences = ["team", "league"] as const;

/** Every string leaf with its path, e.g. ["scripts.team.questions.0.answer", "..."]. */
function leaves(value: unknown, path = ""): Array<[string, string]> {
  if (typeof value === "string") return [[path, value]];
  if (typeof value === "number") return [];
  if (Array.isArray(value)) return value.flatMap((item, index) => leaves(item, `${path}.${index}`));
  if (value && typeof value === "object") return Object.entries(value).flatMap(([key, item]) => leaves(item, path ? `${path}.${key}` : key));
  throw new Error(`Unexpected ${typeof value} at ${path}`);
}

test("each assistant script has four questions in EN and ES, with the same ids in the same order", () => {
  for (const audience of audiences) {
    const en = getAssistantDictionary("en").scripts[audience].questions;
    const es = getAssistantDictionary("es").scripts[audience].questions;
    assert.equal(en.length, 4);
    assert.equal(es.length, 4);
    assert.deepEqual(es.map((q) => q.id), en.map((q) => q.id));
    assert.deepEqual(es.map((q) => q.card.kind), en.map((q) => q.card.kind));
    assert.equal(new Set(en.map((q) => q.id)).size, 4);
  }
});

test("the plan's cards answer the plan's questions", () => {
  const en = getAssistantDictionary("en");
  assert.deepEqual(en.scripts.team.questions.map((q) => q.card.kind), ["match", "result", "checklist", "registration"]);
  assert.deepEqual(en.scripts.league.questions.map((q) => q.card.kind), ["standings", "bracket", "playerId", "balances"]);
  assert.equal(en.heading, "Ask Onzio anything about your season.");
  assert.equal(getAssistantDictionary("es").heading, "Pregúntale a Onzio lo que sea sobre tu temporada.");
  assert.deepEqual(getAssistantDictionary("es").audiences, { team: "Equipos", league: "Ligas" });
});

test("Spanish is its own copy, not the English", () => {
  const en = getAssistantDictionary("en");
  const es = getAssistantDictionary("es");
  for (const audience of audiences) {
    en.scripts[audience].questions.forEach((q, index) => {
      assert.notEqual(es.scripts[audience].questions[index].question, q.question);
      assert.notEqual(es.scripts[audience].questions[index].answer, q.answer);
    });
  }
});

test("the assistant copy says team, never club, and has no dashes, labels or prices", () => {
  for (const locale of locales) {
    for (const [path, text] of leaves(getAssistantDictionary(locale))) {
      const where = `${locale}.${path}`;
      assert.doesNotMatch(text, /\bclub(es)?\b/i, `${where} says club`);
      assert.doesNotMatch(text, /[\u2013\u2014]/, `${where} has an em or en dash`);
      assert.doesNotMatch(text, /coming soon|pr[oó]ximamente|\bbeta\b|\bdemo\b/i, `${where} has a label`);
      assert.doesNotMatch(text, /[$€]|\bUSD\b|\bMXN\b/, `${where} shows a price`);
      assert.doesNotMatch(text, /\bAI\b|\bIA\b|artificial|inteligen/i, `${where} uses an AI buzzword`);
    }
  }
});

test("assistantQuestion: audience, question_id and the page's page_type, as a PostHog-only event", () => {
  const event = assistantQuestion("league", "league_standings");
  assert.deepEqual(event, { name: "assistant_question", props: { audience: "league", question_id: "league_standings" } });
  assert.deepEqual(postHogOnlyProperties(event, { page_type: "home", lang: "es" }), { page_type: "home", lang: "es", audience: "league", question_id: "league_standings" });
});
