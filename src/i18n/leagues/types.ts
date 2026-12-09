/**
 * Copy for the /leagues page. The page mirrors the League Sites reel: six
 * sections in the reel's order (hook, league hub, setup, announcements, Onzio
 * Assistant, close), each with one reel clip placeholder.
 */

/** A section's own copy. */
export type LeagueSectionCopy = {
  /** The section's name: the small label above its headline and the label on its reel clip frame. */
  name: string;
  headline: string;
  /** One or two short sentences under the headline. */
  body: string;
};

export type LeaguesDictionary = {
  meta: {
    title: string;
    description: string;
  };
  /** 1. The reel's opening line. The page's h1. */
  hook: LeagueSectionCopy & { cta: string };
  /** 2. Every team, the schedule, standings and results in one place. */
  hub: LeagueSectionCopy;
  /** 3. Waivers, registration forms and player ID cards. */
  setup: LeagueSectionCopy;
  /** 4. Playoff and finals announcements and the bracket. */
  announcements: LeagueSectionCopy;
  /** 5. The Onzio Assistant. `example` is the message shown in its chat bubble. */
  assistant: LeagueSectionCopy & { example: string };
  /** 6. The close: the call to action as a plain link. */
  close: LeagueSectionCopy & { cta: string };
  /** The contact form below the close, for visitors who would rather write. */
  contact: {
    title: string;
    intro: string;
  };
};
