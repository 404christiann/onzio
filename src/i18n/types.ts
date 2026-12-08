import type { ContactInterest } from "../lib/contact.ts";

type ToolCopy = { title: string; subtitle: string; copy: string };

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
    getStarted: string;
    links: {
      home: string;
      admin: string;
      product: string;
      pricing: string;
      faq: string;
      contact: string;
    };
  };
  hero: {
    titleLead: string;
    titleEmphasis: string;
    copy: string;
    seeAdmin: string;
    talkToUs: string;
  };
  staffTools: {
    titleLine1: string;
    titleLine2: string;
    introLine1: string;
    introLine2: string;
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
    /** English equals PlanFeatures' built-in label, which is generated from its feature lists. */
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
  };
};
