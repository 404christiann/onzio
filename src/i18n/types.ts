import type { ContactInterest } from "../lib/contact.ts";
import type { LeaguesDictionary } from "./leagues/types.ts";
import type { TeamsDictionary } from "./teams/types.ts";

type ToolCopy = { title: string; subtitle: string; copy: string };

type ProblemTile = {
  /** A small label in the tile's picture: a file name, or "Group chat". */
  tag: string;
  title: string;
  copy: string;
};

type PathCard = {
  title: string;
  points: string[];
  /** Text of the card's link to its page. */
  link: string;
};

/**
 * The Rose City FC proof section (RoseCityProof). The homepage and the Teams
 * page each carry their own copy object, so the title and body can differ.
 */
export type RoseCityProofCopy = {
  title: string;
  /** One line of facts, e.g. the team, its league and its city. */
  meta: string;
  body: string;
  /** Text of the link to the Rose City site. */
  siteCta: string;
  /** Text of the link to the reel. */
  reelCta: string;
  /** Alt text for the desktop screenshot. */
  desktopAlt: string;
  /** Alt text for the phone screenshot. */
  phoneAlt: string;
};

export type Dictionary = {
  /** This language's own name, shown on the other locale's language switch. */
  languageName: string;
  meta: {
    title: string;
    description: string;
  };
  header: {
    primaryNavLabel: string;
    mobileNavLabel: string;
    homeLabel: string;
    openNavLabel: string;
    closeNavLabel: string;
    bookCall: string;
    links: {
      teams: string;
      leagues: string;
      pricing: string;
      faq: string;
    };
  };
  hero: {
    /** The headline's first line, e.g. "Your team. Your league." */
    titleLead: string;
    /** The headline's second line, set in the accent color. */
    titleEmphasis: string;
    copy: string;
    /** The one ask: the "Book a 15-minute call" button. */
    bookCall: string;
    /** Names the two buyer cards for screen readers. */
    buyersLabel: string;
    buyers: { team: string; league: string };
  };
  /** The problem section: three ways results get stuck outside the website. */
  problem: {
    title: string;
    tiles: {
      gif: ProblemTile;
      pdf: ProblemTile;
      chat: ProblemTile;
    };
  };
  /** "Choose your path": one card for teams, one for leagues. */
  choosePath: {
    title: string;
    team: PathCard & {
      /** Alt text for the Rose City schedule capture. */
      visualAlt: string;
    };
    league: PathCard & {
      /** The label shown in the reel placeholder frame. */
      visualLabel: string;
    };
  };
  /** The Rose City FC proof section (RoseCityProof). */
  proof: RoseCityProofCopy;
  staffTools: {
    titleLine1: string;
    titleLine2: string;
    introLine1: string;
    introLine2: string;
    /** The section's ask: the "See the admin" link to the tour. */
    cta: string;
    tools: {
      website: ToolCopy;
      competition: ToolCopy;
      staff: ToolCopy;
      analytics: ToolCopy;
    };
    descriptions: {
      website: string;
      competition: string;
      staff: string;
      analytics: string;
    };
    replay: string;
    pauseTour: string;
    playTour: string;
    footer: string;
  };
  pricing: {
    title: string;
    copy: string;
    close: string;
    cta: string;
    planFeaturesLabel: string;
  };
  adminTour: {
    /** Contains `{chapter}`, replaced by the current chapter's label. */
    stageLabel: string;
    chaptersLabel: string;
  };
  notFound: {
    title: string;
    text: string;
    backHome: string;
  };
  faq: {
    title: string;
    intro: string;
    topicsLabel: string;
    hint: string;
    topics: {
      costs: { label: string; title: string };
      website: { label: string; title: string };
      registrations: { label: string; title: string };
    };
    pictures: { costs: string; website: string; registrations: string };
    items: Array<{ question: string; answer: string }>;
  };
  contact: {
    title: string;
    intro: string;
    form: {
      ariaLabel: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      interestLegend: string;
      interests: Record<ContactInterest, string>;
      submit: string;
      sending: string;
      consent: string;
      successTitle: string;
      successText: string;
      errorValidation: string;
      errorGeneric: string;
    };
  };
  footer: {
    homeLabel: string;
    tagline: string;
    exploreHeading: string;
    contact: string;
    seeItLiveHeading: string;
    roseCityFc: string;
    reel: string;
    /** Read by screen readers after an external link's text. */
    opensInNewTab: string;
    legalHeading: string;
    privacyChoices: string;
    /** Contains `{year}`, replaced by the current year. */
    copyright: string;
  };
  privacyChoices: {
    /** The browser tab title. */
    metaTitle: string;
    metaDescription: string;
    title: string;
    intro: string;
    optOut: string;
    gpc: string;
    backHome: string;
    toggle: {
      checking: string;
      /** Contains `{status}`, replaced by optedOut or notOptedOut. */
      statusLine: string;
      optedOut: string;
      notOptedOut: string;
      gpcNotice: string;
      optBackIn: string;
      optOutButton: string;
    };
  };
  /** Placeholder frames for media that will be cut from the League Sites reel. */
  reelSlot: {
    /** The tag shown in every ReelSlot frame. */
    placeholder: string;
  };
  teams: TeamsDictionary;
  leagues: LeaguesDictionary;
};
