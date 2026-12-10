/**
 * Copy for the /teams page, in page order: hero, what the website includes,
 * posting a score (the admin tour) and the close.
 */
export type TeamsDictionary = {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    title: string;
    copy: string;
    /** One line under the Book a call button. */
    note: string;
    /** The line under the screenshots; the link to the Rose City site follows it. */
    caption: string;
    desktopAlt: string;
    phoneAlt: string;
  };
  /** What the website includes: one row a page. */
  features: {
    title: string;
    items: Array<{ title: string; text: string }>;
  };
  scorePosting: {
    title: string;
    copy: string;
  };
  close: {
    /** The contact section's heading. */
    title: string;
    /** "Run a league?" and the text of the link to the Leagues page, under the form. */
    leaguesPrompt: string;
    leaguesLink: string;
  };
};
