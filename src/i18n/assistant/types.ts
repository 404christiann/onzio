/** A crest drawn as a colored disc with the team's initials. */
export type AssistantTeam = { name: string; mark: string; color: string };

/** The rich card under an answer. Every string a card shows is here, so the component holds no copy. */
export type AssistantCard =
  | { kind: "match"; label: string; home: AssistantTeam; away: AssistantTeam; when: string; field: string; mapLink: string }
  | { kind: "result"; label: string; home: AssistantTeam; away: AssistantTeam; score: [number, number]; scorers: string[]; recapLink: string }
  | { kind: "checklist"; title: string; summary: string; people: Array<{ name: string; status: string }>; action: string; actionDone: string }
  | { kind: "registration"; title: string; rows: Array<{ label: string; value: string }>; action: string }
  | { kind: "standings"; title: string; columns: [string, string, string]; rows: Array<{ team: AssistantTeam; played: number; goalDifference: string; points: number }> }
  | { kind: "bracket"; title: string; when: string; ties: Array<{ home: AssistantTeam; homeSeed: number; away: AssistantTeam; awaySeed: number }> }
  | { kind: "playerId"; league: string; number: string; name: string; team: AssistantTeam; status: string; idLabel: string; id: string; photoLabel: string }
  | { kind: "balances"; title: string; teams: Array<{ team: AssistantTeam; status: string }>; action: string; actionDone: string };

export type AssistantQuestion = {
  /** Stable id, the same on EN and ES: sent with the assistantQuestion event. */
  id: string;
  /** Who is asking, shown in front of the chip: "Parent", "Coach". */
  asker: string;
  question: string;
  answer: string;
  card: AssistantCard;
};

export type AssistantAudience = "team" | "league";

export type AssistantDictionary = {
  heading: string;
  /** The assistant's name in the chat header. */
  title: string;
  switchLabel: string;
  audiences: Record<AssistantAudience, string>;
  chipsLabel: string;
  startOver: string;
  typing: string;
  /** Shown in the empty chat before the first question. */
  empty: string;
  scripts: Record<AssistantAudience, { name: string; questions: AssistantQuestion[] }>;
};
