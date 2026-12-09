import { leaguesEn } from "./leagues/en.ts";
import { teamsEn } from "./teams/en.ts";
import type { Dictionary } from "./types.ts";

export const en: Dictionary = {
  languageName: "English",
  meta: {
    title: "Onzio — A better digital home for your soccer club",
    description:
      "Onzio hosts your site and gives staff one admin for pages, schedules, rosters, and registration, whether you run one club or a whole league.",
  },
  header: {
    primaryNavLabel: "Primary navigation",
    mobileNavLabel: "Mobile navigation",
    homeLabel: "Onzio home",
    openNavLabel: "Open navigation",
    closeNavLabel: "Close navigation",
    bookCall: "Book a call",
    links: {
      teams: "Teams",
      leagues: "Leagues",
      pricing: "Pricing",
      faq: "FAQ",
    },
  },
  hero: {
    titleLead: "Your club deserves",
    titleEmphasis: "a better home.",
    copy: "Onzio hosts your site and gives staff one admin for pages, schedules, rosters, and registration, whether you run one club or a whole league.",
    seeAdmin: "See the admin",
    talkToUs: "Talk to us",
  },
  staffTools: {
    titleLine1: "The tools your staff",
    titleLine2: "will actually use.",
    introLine1: "The everyday work behind a great club.",
    introLine2: "All in one place. Easy to keep moving.",
    tools: {
      website: {
        title: "Update your website",
        subtitle: "Publish without a developer.",
        copy: "Keep your homepage, programs, tryouts, sponsors, and club details current.",
      },
      competition: {
        title: "Run the season",
        subtitle: "Keep every match in order.",
        copy: "Manage rosters, schedules, results, standings, and season stats together.",
      },
      staff: {
        title: "Bring your staff together",
        subtitle: "Give the right people access.",
        copy: "Invite approved club staff to a workspace separate from the public site.",
      },
      analytics: {
        title: "Understand the season",
        subtitle: "See how your club is progressing.",
        copy: "Review match and player performance in one clear view.",
      },
    },
    descriptions: {
      website: "Illustration: in Rose City FC's admin, a staff member publishes the Tryouts page, and it goes live on the club website.",
      competition: "Illustration: a staff member enters a 3-1 result, and Rose City FC moves to the top of the standings.",
      staff: "Illustration: in Team Access, a club administrator invites a coach by email, and they join the list as invited.",
      analytics: "Illustration: a player's goal contributions per match, read back match by match. Names and numbers are made up.",
    },
    replay: "Replay",
    pauseTour: "Pause tour",
    playTour: "Play tour",
    footer: "Built for the work behind the club.",
  },
  pricing: {
    title: "Pricing",
    copy: "One monthly plan, no contract. Every club starts with the website, hosting, admin, and updates. Add the features you need, for a single club or a whole league. We'll quote it on a short call, including the one-time website setup.",
    close: "Not sure what you need? Tell us about your club or league and we'll put it together.",
    cta: "Book a call",
    planFeaturesLabel: "Every plan includes Website, Hosting, Admin, Updates. For clubs and academies: Tryout sign-ups, Registration & waivers, Online payments, Rosters, Schedules, Season results. For leagues and tournaments: Team registration & waivers, Schedules & standings, Tournament brackets, Club accounts, Staff accounts, Online payments.",
  },
  adminTour: {
    stageLabel: "Illustration: Rose City FC's Onzio admin next to its public website. {chapter}. Names and numbers are made up.",
    chaptersLabel: "Admin tour chapters",
  },
  notFound: {
    title: "Page not found",
    text: "The page you're looking for doesn't exist or has moved.",
    backHome: "Back to home",
  },
  faq: {
    title: "Questions clubs ask",
    intro: "Costs, what's included, and what your staff can change themselves.",
    topicsLabel: "FAQ topics",
    hint: "Choose another topic to explore more questions.",
    topics: {
      costs: { label: "Costs", title: "Costs & commitment" },
      website: { label: "Website", title: "Managing your website" },
      registrations: { label: "Registrations", title: "Player registrations" },
    },
    pictures: {
      costs: "Every plan includes the website, hosting, admin portal, and updates, and is quoted to what you need. Bring your own domain, or get help with one.",
      website: "Staff can update the homepage, programs, tryouts, roster, schedule, results, and sponsors.",
      registrations: "A player registration with the waiver signed and the payment taken through Stripe.",
    },
    items: [
      {
        question: "How much does Onzio cost?",
        answer: "Every plan includes your professional website, hosting, the Onzio admin portal, and platform updates. Your monthly price depends on what your club, league, or tournament needs, and we scope it with you in one conversation.",
      },
      {
        question: "Do I need my own domain?",
        answer: "Bring your own, or we'll help you get one.",
      },
      {
        question: "Can our club update the website?",
        answer: "Yes. Approved club staff can use the admin portal to update the homepage, programs, tryouts, roster, schedule, match results, sponsors, and other supported club content.",
      },
      {
        question: "Is the subscription month-to-month?",
        answer: "Yes. Onzio is month-to-month with no annual commitment and no special notice period. Cancel before the next renewal and your access continues through the period you already paid for.",
      },
      {
        question: "Does Onzio handle player registration or participant payments?",
        answer: "Yes. Clubs can create native registration forms, collect participant details and waivers, and accept payments through their connected Stripe account. Existing external registration links can stay in place wherever a club prefers them.",
      },
    ],
  },
  contact: {
    title: "What's next for your club?",
    intro: "Share a few details. We'll talk about how Onzio could help.",
    form: {
      ariaLabel: "Club inquiry",
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "you@club.com",
      phoneLabel: "Phone number",
      phonePlaceholder: "(555) 123-4567",
      interestLegend: "What are you interested in?",
      interests: {
        "team-portal": "Team website and portal",
        "league-portal": "League website and portal",
        "registration-forms": "Registration, waivers and signup forms",
        "something-else": "Something else",
      },
      submit: "Send inquiry",
      sending: "Sending inquiry…",
      consent: "By submitting, you agree that Onzio may contact you about your inquiry.",
      successTitle: "Thanks for reaching out.",
      successText: "Your inquiry has been sent. We'll be in contact soon.",
      errorValidation: "Please complete every field with valid information.",
      errorGeneric: "Your inquiry could not be sent. Please try again.",
    },
  },
  footer: {
    homeLabel: "Onzio home",
    tagline: "Built for the world's game.",
    exploreHeading: "Explore",
    contact: "Contact",
    seeItLiveHeading: "See it live",
    roseCityFc: "Rose City FC site",
    reel: "Watch the reel",
    opensInNewTab: "(opens in a new tab)",
    legalHeading: "Legal",
    privacyChoices: "Do not sell or share my personal information",
    copyright: "© {year} Onzio",
  },
  privacyChoices: {
    metaTitle: "Privacy choices · Onzio",
    metaDescription: "Choose whether Onzio shares information about your visits and contact form with Meta, and how we count site visits with PostHog.",
    title: "Privacy choices",
    intro:
      "When these tools are turned on, Onzio may share information about how you browse this site and when you send the contact form with Meta, to measure our ads, and with PostHog, to understand how the site is used.",
    optOut:
      "You can opt out of this sharing here. Opting out stops sharing with Meta from this browser. We still count basic site visits with PostHog, without session recordings and without your name, email, or phone number.",
    gpc: "If your browser sends a Global Privacy Control signal, we treat it as an opt-out automatically.",
    backHome: "Back to Onzio",
    toggle: {
      checking: "Checking your current choice…",
      statusLine: "Current status: {status}",
      optedOut: "Opted out",
      notOptedOut: "Not opted out",
      gpcNotice:
        "Your browser is sending a Global Privacy Control signal. We honor it automatically, so we do not share your data with Meta while it is on.",
      optBackIn: "Opt back in",
      optOutButton: "Opt out of sharing",
    },
  },
  reelSlot: {
    placeholder: "Reel clip placeholder",
  },
  teams: teamsEn,
  leagues: leaguesEn,
};
