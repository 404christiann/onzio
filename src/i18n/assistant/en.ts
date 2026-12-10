import type { AssistantDictionary, AssistantTeam } from "./types.ts";

// Made-up teams, the same eight as the League Sites reel.
const rangers: AssistantTeam = { name: "Eastside Rangers", mark: "ER", color: "#1B3A8C" };
const united: AssistantTeam = { name: "Valley United", mark: "VU", color: "#7A1F2B" };
const halcones: AssistantTeam = { name: "Halcones FC", mark: "H", color: "#111827" };
const norte: AssistantTeam = { name: "Deportivo Norte", mark: "DN", color: "#0E6E5C" };
const sur: AssistantTeam = { name: "Atlético Sur", mark: "AS", color: "#C2410C" };
const lakeview: AssistantTeam = { name: "Lakeview SC", mark: "L", color: "#2563A8" };
const northgate: AssistantTeam = { name: "Northgate City", mark: "NC", color: "#3F3F46" };
const pinos: AssistantTeam = { name: "Unión Pinos", mark: "UP", color: "#166534" };

export const assistantEn: AssistantDictionary = {
  heading: "Ask Onzio anything about your season.",
  title: "Onzio Assistant",
  switchLabel: "Who is asking",
  audiences: { team: "Teams", league: "Leagues" },
  chipsLabel: "Questions to try",
  startOver: "Start over",
  typing: "Onzio Assistant is writing",
  empty: "Pick a question to see the answer.",
  scripts: {
    team: {
      name: "Eastside Rangers",
      questions: [
        {
          id: "team_next_game",
          asker: "Parent",
          question: "What time is Saturday's game and where?",
          answer: "Saturday's game kicks off at 10:00 AM at Riverside Park, Field 2.",
          card: { kind: "match", label: "Next game", home: rangers, away: united, when: "Saturday, 10:00 AM", field: "Riverside Park, Field 2", mapLink: "Open in Maps" },
        },
        {
          id: "team_last_result",
          asker: "Player",
          question: "Did we win last night?",
          answer: "Yes. Rangers beat Valley United 3-1.",
          card: { kind: "result", label: "Final", home: rangers, away: united, score: [3, 1], scorers: ["D. Morales 12', 58'", "A. Reyes 77'"], recapLink: "Read the recap" },
        },
        {
          id: "team_waivers",
          asker: "Coach",
          question: "Who hasn't signed their waiver yet?",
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
          answer: "Yes. D. Morales is registered, has a signed waiver and no suspension.",
          card: { kind: "playerId", league: "Valley Sunday League", number: "#10", name: "D. Morales", team: rangers, status: "Eligible", idLabel: "Card ID", id: "VSL-0410", photoLabel: "Player photo" },
        },
        {
          id: "league_balances",
          asker: "League admin",
          question: "Which teams still owe registration?",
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
