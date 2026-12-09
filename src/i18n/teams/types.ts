import type { RoseCityProofCopy } from "../types.ts";

/** The pages a Teams-page feature list can show an icon for. */
export type TeamSiteItemKey = "homepage" | "roster" | "schedule" | "tickets" | "shop" | "news" | "sponsors";

export type MatchDayItemKey = "next" | "kickoff" | "venue" | "tickets" | "results" | "summary";

/**
 * Copy for the /teams page, in page order: hero, team site, match-day pages,
 * easy score posting, Rose City proof, the cross-link to leagues, the close.
 */
export type TeamsDictionary = {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    title: string;
    copy: string;
    cta: string;
    /** One line under the button. */
    note: string;
    desktopAlt: string;
    phoneAlt: string;
  };
  teamSite: {
    title: string;
    intro: string;
    items: Array<{ key: TeamSiteItemKey; title: string; text: string }>;
    /** The closing cell of the grid. */
    liveNote: string;
  };
  matchDay: {
    title: string;
    intro: string;
    items: Array<{ key: MatchDayItemKey; title: string; text: string }>;
    imageAlt: string;
  };
  scorePosting: {
    title: string;
    copy: string;
    steps: string[];
    stepsLabel: string;
  };
  /** The Rose City FC proof section: pass to RoseCityProof as `copy`. */
  proof: RoseCityProofCopy;
  leagues: {
    title: string;
    cta: string;
  };
  close: {
    /** The call strip above the contact form. */
    callLead: string;
    callCopy: string;
    cta: string;
    /** The contact section's heading and intro; the form is the fallback to the call. */
    contactTitle: string;
    contactIntro: string;
  };
};
