import { leaguesEn } from "./leagues/en.ts";
import { teamsEn } from "./teams/en.ts";
import type { Dictionary } from "./types.ts";

export const en: Dictionary = {
  languageName: "English",
  meta: {
    title: "Run your team or league online | Onzio",
    description:
      "Onzio runs your team or league online: the website, the scores, the schedules and standings, and registration, all updated from one portal.",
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
    titleLead: "Your team. Your league.",
    titleEmphasis: "One place to run it all online.",
    copy: "Onzio builds and hosts your website and gives your staff one portal to post scores, update schedules and standings, and run registration. No developer, no GIFs, no PDFs.",
    bookCall: "Book a 15-minute call",
    buyersLabel: "Choose your path",
    buyers: { team: "I run a team", league: "I run a league" },
  },
  problem: {
    title: "Your results shouldn't live in a GIF, a PDF or a group text.",
    tiles: {
      gif: {
        tag: "schedule.gif",
        title: "The schedule is a GIF",
        copy: "Sunday's games go out as one image. You can't search it, and every change means making a new one.",
      },
      pdf: {
        tag: "standings.pdf",
        title: "The standings are a PDF",
        copy: "Someone rebuilds the file after every game day, so the table is always a step behind.",
      },
      chat: {
        tag: "Group chat",
        title: "The score is in the group chat",
        copy: "Field changes and final scores go out by text, and someone always misses them.",
      },
    },
  },
  choosePath: {
    title: "Built for teams. Built for leagues.",
    team: {
      title: "For teams",
      points: [
        "A team site that looks like yours",
        "Match-day pages for every game",
        "Post the score from your phone",
      ],
      link: "See what teams get",
      visualAlt: "Rose City FC's schedule on a phone, with the next match, past results and match summary links.",
    },
    league: {
      title: "For leagues",
      points: [
        "A league hub with every team, the schedule, standings and results",
        "Waivers, registration and player ID cards",
        "Announcements for playoffs and finals",
        "Onzio Assistant: just tell Onzio what changed",
      ],
      link: "See what leagues get",
      visualLabel: "League hub",
    },
  },
  proof: {
    title: "See it live: Rose City FC",
    meta: "Rose City FC · UPSL Premier SoCal North · Pasadena",
    body: "Rose City's site runs on Onzio: the schedule, results, roster, tickets and news are all updated from one portal. Open it and click around.",
    siteCta: "See the Rose City site",
    reelCta: "Watch the reel",
    desktopAlt: "Rose City FC's homepage on a desktop screen, with the team crest, the navigation and a hero photo.",
    phoneAlt: "Rose City FC's schedule on a phone, with the next match, past results and match summary links.",
  },
  staffTools: {
    titleLine1: "One portal for everything",
    titleLine2: "your staff updates.",
    introLine1: "The everyday work behind a great team or league.",
    introLine2: "All in one place. Easy to keep moving.",
    cta: "See the admin",
    tools: {
      website: {
        title: "Update your website",
        subtitle: "Publish without a developer.",
        copy: "Keep your homepage, programs, tryouts, sponsors, and team or league details current.",
      },
      competition: {
        title: "Run the season",
        subtitle: "Keep every match in order.",
        copy: "Manage rosters, schedules, results, standings, and season stats for one team or a whole league.",
      },
      staff: {
        title: "Bring your staff together",
        subtitle: "Give the right people access.",
        copy: "Invite approved team or league staff to a workspace separate from the public site.",
      },
      analytics: {
        title: "Understand the season",
        subtitle: "See how your team is progressing.",
        copy: "Review match and player performance in one clear view.",
      },
    },
    descriptions: {
      website: "Illustration: in Rose City FC's admin, a staff member publishes the Tryouts page, and it goes live on the team website.",
      competition: "Illustration: a staff member enters a 3-1 result, and Rose City FC moves to the top of the standings.",
      staff: "Illustration: in Team Access, a team administrator invites a coach by email, and they join the list as invited.",
      analytics: "Illustration: a player's goal contributions per match, read back match by match. Names and numbers are made up.",
    },
    replay: "Replay",
    pauseTour: "Pause tour",
    playTour: "Play tour",
    footer: "Built for the work behind every team and league.",
  },
  pricing: {
    title: "Pricing",
    copy: "One monthly plan, no contract. Every plan starts with the website, hosting, admin, and updates. Add the features you need, for a single team or a whole league. We'll quote it on a short call, including the one-time website setup.",
    close: "Not sure what you need? Tell us about your team or league and we'll put it together.",
    cta: "Book a call",
    planFeaturesLabel: "Every plan includes Website, Hosting, Admin, Updates. For teams and academies: Tryout sign-ups, Registration & waivers, Online payments, Rosters, Schedules, Season results. For leagues and tournaments: Team registration & waivers, Schedules & standings, Tournament brackets, Player ID cards, Announcements, Onzio Assistant, Team accounts, Staff accounts, Online payments.",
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
    title: "Questions teams and leagues ask",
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
        answer: "Every plan includes your professional website, hosting, the Onzio admin portal, and platform updates. Your monthly price depends on what your team, league, or tournament needs, and we scope it with you in one conversation.",
      },
      {
        question: "Do I need my own domain?",
        answer: "Bring your own, or we'll help you get one.",
      },
      {
        question: "Can our team update the website?",
        answer: "Yes. Approved team staff can use the Onzio portal to update the homepage, programs, tryouts, roster, schedule, match results, sponsors, and other supported team content.",
      },
      {
        question: "Is the subscription month-to-month?",
        answer: "Yes. Onzio is month-to-month with no annual commitment and no special notice period. Cancel before the next renewal and your access continues through the period you already paid for.",
      },
      {
        question: "Does Onzio handle player registration or participant payments?",
        answer: "Yes. Teams and leagues can create native registration forms, collect participant details and waivers, and accept payments through their connected Stripe account. Existing external registration links can stay in place wherever a team prefers them.",
      },
      {
        question: "Can our league update the site ourselves?",
        answer: "Yes. League staff post scores, move games, update the schedule and standings, and send announcements from the Onzio portal. No developer needed.",
      },
      {
        question: "Can we run waivers, registration and player ID cards for our whole league?",
        answer: "Yes. You set up waivers, registration forms and player ID cards in a few taps in the Onzio portal. Each ID card shows the player's photo, name, number and team, with a QR code and a Verified badge.",
      },
    ],
  },
  contact: {
    title: "Let's talk about your team or league.",
    intro: "Share a few details and we'll set up a short call about how Onzio can help.",
    form: {
      ariaLabel: "Team or league inquiry",
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "you@yourteam.com",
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
