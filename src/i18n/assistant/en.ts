import type { AssistantDictionary, AssistantTeam } from "./types.ts";

// The Teams script uses Rose City FC, its crest and its real fixtures as example data. The people in it are made up.
const roseCity: AssistantTeam = { name: "Rose City FC", mark: "RC", color: "#111111", logo: "/images/rose-city/crest.webp" };
const tft: AssistantTeam = { name: "TFT FC", mark: "TF", color: "#3F3F46" };
const aysd: AssistantTeam = { name: "AYSD D1", mark: "AY", color: "#2563A8" };

// The Leagues script uses the made-up league from the League Sites reel, with its eight crests (public/images/assistant/crests, see CREDITS.md there).
const crest = (slug: string) => `/images/assistant/crests/${slug}.svg`;
const rangers: AssistantTeam = { name: "Eastside Rangers", mark: "ER", color: "#1B3A8C", logo: crest("eastside-rangers") };
const united: AssistantTeam = { name: "Valley United", mark: "VU", color: "#7A1F2B", logo: crest("valley-united") };
const halcones: AssistantTeam = { name: "Halcones FC", mark: "H", color: "#111827", logo: crest("halcones-fc") };
const norte: AssistantTeam = { name: "Deportivo Norte", mark: "DN", color: "#0E6E5C", logo: crest("deportivo-norte") };
const sur: AssistantTeam = { name: "Atlético Sur", mark: "AS", color: "#C2410C", logo: crest("atletico-sur") };
const lakeview: AssistantTeam = { name: "Lakeview SC", mark: "L", color: "#2563A8", logo: crest("lakeview-sc") };
const northgate: AssistantTeam = { name: "Northgate City", mark: "NC", color: "#3F3F46", logo: crest("northgate-city") };
const pinos: AssistantTeam = { name: "Unión Pinos", mark: "UP", color: "#166534", logo: crest("union-pinos") };

export const assistantEn: AssistantDictionary = {
  heading: "Ask Onzio anything about your season.",
  title: "Onzio Assistant",
  switchLabel: "Show questions for",
  audiences: { team: "Teams", league: "Leagues" },
  chipsLabel: "Questions to try",
  startOver: "Start over",
  greeting: "What do you want to know?",
  placeholder: "Ask Onzio…",
  thinking: "Thinking",
  scripts: {
    team: {
      name: "Rose City FC",
      questions: [
        {
          id: "team_next_game",
          asker: "Parent",
          question: "What time is Saturday's game and where?",
          steps: [{ doing: "Checking the schedule", done: "Checked the schedule" }, { doing: "Finding the field", done: "Found the field" }],
          answer: "Saturday's game kicks off at 5:30 PM at Championship Stadium in Irvine.",
          card: { kind: "match", label: "Next game", home: roseCity, away: tft, versus: "vs", when: "Saturday, March 13, 5:30 PM", field: "Championship Stadium, Irvine, CA", mapLink: "Open in Maps" },
        },
        {
          id: "team_last_result",
          asker: "Player",
          question: "Did we win last night?",
          steps: [{ doing: "Reading last night's result", done: "Read last night's result" }, { doing: "Finding the scorers", done: "Found the scorers" }],
          answer: "Yes. Rose City beat AYSD D1 5-3.",
          card: { kind: "result", label: "Final", home: roseCity, away: aysd, score: [5, 3], scorers: ["M. Ortega 12', 58'", "A. Reyes 31'", "L. Vargas 66', 84'"], recapLink: "Read the recap" },
        },
        {
          id: "team_waivers",
          asker: "Coach",
          question: "Who hasn't signed their waiver yet?",
          steps: [{ doing: "Checking 18 waivers", done: "Checked 18 waivers" }, { doing: "Finding who is missing", done: "3 players are missing" }],
          answer: "Three players still need a signed waiver.",
          card: {
            kind: "checklist",
            title: "Waivers",
            summary: "15 of 18 signed",
            people: [
              { name: "J. Castillo", status: "Not opened" },
              { name: "M. Nguyen", status: "Opened, not signed" },
              { name: "T. Brooks", status: "Sent yesterday" },
            ],
            action: "Send reminder",
            actionDone: "Reminder sent",
          },
        },
        {
          id: "team_registration",
          asker: "Parent",
          question: "Can my son still sign up for spring?",
          steps: [{ doing: "Checking spring registration", done: "Spring registration is open" }, { doing: "Reading the deadline", done: "It closes March 1" }],
          answer: "Yes. Spring registration is open until March 1.",
          card: {
            kind: "registration",
            title: "Spring season registration",
            rows: [
              { label: "Deadline", value: "March 1" },
              { label: "Price", value: "Set by your team" },
            ],
            action: "Register",
          },
        },
      ],
    },
    league: {
      name: "Valley Sunday League",
      questions: [
        {
          id: "league_standings",
          asker: "Fan",
          question: "Who's top of the table?",
          steps: [{ doing: "Reading the standings", done: "Read the standings" }, { doing: "Checking goal difference", done: "Checked goal difference" }],
          answer: "Halcones FC lead with 13 points. Eastside Rangers are second on goal difference.",
          card: {
            kind: "standings",
            title: "Standings",
            columns: ["P", "GD", "Pts"],
            rows: [
              { team: halcones, played: 6, goalDifference: "+7", points: 13 },
              { team: rangers, played: 6, goalDifference: "+5", points: 12 },
              { team: united, played: 6, goalDifference: "+4", points: 12 },
              { team: norte, played: 6, goalDifference: "+1", points: 10 },
              { team: sur, played: 6, goalDifference: "0", points: 8 },
            ],
          },
        },
        {
          id: "league_liguilla",
          asker: "Coach",
          question: "When does the liguilla start?",
          steps: [{ doing: "Finding the liguilla announcement", done: "Found the announcement" }, { doing: "Reading the bracket", done: "Read the bracket" }],
          answer: "The liguilla starts Sunday, May 3. All eight teams qualify.",
          card: {
            kind: "bracket",
            title: "Liguilla: quarterfinals",
            when: "Sunday, May 3",
            ties: [
              { home: halcones, homeSeed: 1, away: pinos, awaySeed: 8 },
              { home: rangers, homeSeed: 2, away: northgate, awaySeed: 7 },
              { home: united, homeSeed: 3, away: lakeview, awaySeed: 6 },
              { home: norte, homeSeed: 4, away: sur, awaySeed: 5 },
            ],
          },
        },
        {
          id: "league_eligibility",
          asker: "Referee",
          question: "Is D. Morales eligible to play Sunday?",
          steps: [{ doing: "Finding D. Morales's player card", done: "Found card VSL-0410" }, { doing: "Checking waiver and suspensions", done: "Waiver signed, no suspension" }],
          answer: "Yes. D. Morales is registered, has a signed waiver and no suspension.",
          card: { kind: "playerId", league: "Valley Sunday League", number: "#10", name: "D. Morales", team: rangers, status: "Eligible", idLabel: "Card ID", id: "VSL-0410", photoLabel: "Player photo" },
        },
        {
          id: "league_balances",
          asker: "League admin",
          question: "Which teams still owe registration?",
          steps: [{ doing: "Checking team registrations", done: "Checked 8 teams" }, { doing: "Finding balances due", done: "2 balances due" }],
          answer: "Two teams have a balance due.",
          card: {
            kind: "balances",
            title: "Registration",
            teams: [
              { team: lakeview, status: "Balance due" },
              { team: pinos, status: "Balance due" },
            ],
            action: "Send reminder",
            actionDone: "Reminder sent",
          },
        },
      ],
    },
  },
};
