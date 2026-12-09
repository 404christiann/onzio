// What "Book a call" does when the cal.com modal is unavailable (not configured,
// embed.js blocked or too slow). Pages with a contact form (id="contact") scroll
// to it. Pages without one (/teams, /leagues, privacy) go to the clicked
// button's fallbackHref, the homepage's contact form.

export type ContactFallbackAction =
  | { type: "scroll" } // already at #contact: scroll the form into view
  | { type: "hash"; hash: string } // jump to the form on this page
  | { type: "navigate"; href: string }; // leave this page for fallbackHref

export function contactFallbackAction(input: {
  hasContactSection: boolean;
  currentHash: string;
  fallbackHref: string;
}): ContactFallbackAction {
  if (!input.hasContactSection) return { type: "navigate", href: input.fallbackHref };
  if (input.currentHash === "#contact") return { type: "scroll" };
  return { type: "hash", hash: "#contact" };
}
