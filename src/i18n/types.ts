import type { ContactInterest } from "../lib/contact.ts";
import type { LeaguesDictionary } from "./leagues/types.ts";
import type { TeamsDictionary } from "./teams/types.ts";

/** A homepage path card: "For teams" or "For leagues". */
type PathCopy = {
  title: string;
  copy: string;
  /** Text of the card's link to its page. */
  link: string;
};

/**
 * The Rose City FC proof section on the Teams page (RoseCityProof).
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
    };
  };
  hero: {
    title: string;
    copy: string;
    /** The line under the Book a call button. */
    note: string;
    /** "Rose City FC runs on Onzio." and the text of its link to the Rose City site. */
    proof: { text: string; link: string };
    paths: { team: PathCopy; league: PathCopy };
  };
  pricing: {
    title: string;
    copy: string;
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
    faq: string;
    contact: string;
    roseCityFc: string;
    reel: string;
    /** Read by screen readers after an external link's text. */
    opensInNewTab: string;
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
