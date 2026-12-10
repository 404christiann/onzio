/** A team and its crest: the logo file when there is one, otherwise a colored disc with the team's initials. */
export type AssistantTeam = { name: string; mark: string; color: string; logo?: string };

/** One line of the change card: what changes, and from what to what. A team shows its crest; otherwise an icon. */
export type AssistantChange = {
  team?: AssistantTeam;
  icon?: "calendar" | "users" | "form" | "waiver" | "cup" | "website";
  title: string;
  detail: string;
  /** Shown struck through, before the arrow. Left out when there was nothing before. */
  before?: string;
  after: string;
};

/** The card under a reply: the changes Onzio is ready to make, and the button that makes them. */
export type AssistantCard = { title: string; sub: string; rows: AssistantChange[]; apply: string; applied: string };

/** A line the assistant shows while it works: "Recalculating standings", then "Recalculated standings". */
export type AssistantStep = { doing: string; done: string };

export type AssistantQuestion = {
  /** Stable id, the same on EN and ES: sent with the assistant_question event. */
  id: string;
  /** The short label on the suggestion chip. */
  chip: string;
  /** What staff tell Onzio: typed into the composer and sent as the bubble. */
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
  /** Names the group of suggestion chips for screen readers. */
  chipsLabel: string;
  startOver: string;
  /** The empty chat: the line under the mascot, and the composer's placeholder. */
  greeting: string;
  placeholder: string;
  thinking: string;
  /** The change card's second button. */
  cancel: string;
  scripts: Record<AssistantAudience, { name: string; questions: AssistantQuestion[] }>;
};
