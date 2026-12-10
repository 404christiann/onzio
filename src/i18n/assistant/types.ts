/** A team and its crest: the logo file when there is one, otherwise a colored disc with the team's initials. */
export type AssistantTeam = { name: string; mark: string; color: string; logo?: string };

/** The rich card under an answer. Every string a card shows is here, so the components hold no copy. */
export type AssistantCard =
  | { kind: "match"; label: string; home: AssistantTeam; away: AssistantTeam; versus: string; when: string; field: string; mapLink: string }
  | { kind: "result"; label: string; home: AssistantTeam; away: AssistantTeam; score: [number, number]; scorers: string[]; recapLink: string }
  | { kind: "checklist"; title: string; summary: string; people: Array<{ name: string; status: string }>; action: string; actionDone: string }
  | { kind: "registration"; title: string; rows: Array<{ label: string; value: string }>; action: string }
  | { kind: "standings"; title: string; columns: [string, string, string]; rows: Array<{ team: AssistantTeam; played: number; goalDifference: string; points: number }> }
  | { kind: "bracket"; title: string; when: string; ties: Array<{ home: AssistantTeam; homeSeed: number; away: AssistantTeam; awaySeed: number }> }
  | { kind: "playerId"; league: string; number: string; name: string; team: AssistantTeam; status: string; idLabel: string; id: string; photoLabel: string }
  | { kind: "balances"; title: string; teams: Array<{ team: AssistantTeam; status: string }>; action: string; actionDone: string };

/** A line the assistant shows while it works: "Checking the schedule", then "Checked the schedule". */
export type AssistantStep = { doing: string; done: string };

export type AssistantQuestion = {
  /** Stable id, the same on EN and ES: sent with the assistant_question event. */
  id: string;
  /** Who is asking, shown above the question on its chip: "Parent", "Coach". */
  asker: string;
  question: string;
  steps: [AssistantStep, AssistantStep];
  answer: string;
  card: AssistantCard;
};

export type AssistantAudience = "team" | "league";

export type AssistantDictionary = {
  heading: string;
  /** The assistant's name in the chat header. */
  title: string;
  /** Names the Teams | Leagues switch for screen readers. */
  switchLabel: string;
  audiences: Record<AssistantAudience, string>;
  /** Names the group of question chips for screen readers. */
  chipsLabel: string;
  startOver: string;
  /** The empty chat: the line under the mascot, and the composer's placeholder. */
  greeting: string;
  placeholder: string;
  thinking: string;
  scripts: Record<AssistantAudience, { name: string; questions: [AssistantQuestion, AssistantQuestion, AssistantQuestion, AssistantQuestion] }>;
};
