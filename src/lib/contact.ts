/** The options the contact form shows. */
export const contactInterests = [
  { value: "team-portal", label: "Team website and portal" },
  { value: "league-portal", label: "League website and portal" },
  { value: "registration-forms", label: "Registration, waivers and signup forms" },
  { value: "something-else", label: "Something else" },
] as const;

/**
 * Options earlier versions of the form submitted. /api/contact still accepts
 * them so a page cached before the change can finish submitting; the form no
 * longer shows them.
 */
export const legacyContactInterests = [
  { value: "new-club-website", label: "New team website (legacy option)" },
  { value: "replace-club-website", label: "Replacing current team website (legacy option)" },
  { value: "learn-about-onzio", label: "Learning more about Onzio (legacy option)" },
] as const;

/** The values the form shows (and the dictionaries label). */
export type ContactInterest = (typeof contactInterests)[number]["value"];

export type LegacyContactInterest = (typeof legacyContactInterests)[number]["value"];

/** Every value /api/contact accepts. */
export type AcceptedContactInterest = ContactInterest | LegacyContactInterest;

/** The email label for each accepted value, shown and legacy. */
export const contactInterestLabels = Object.fromEntries(
  [...contactInterests, ...legacyContactInterests].map((interest) => [interest.value, interest.label]),
) as Record<AcceptedContactInterest, string>;
