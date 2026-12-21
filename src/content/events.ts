import { eventDetails, ticketOptions, usd } from "@/config/event-offers";
import type { GlobalEvent } from "@/types";
import { summitPillars } from "./summit";

/**
 * Event registry for GLOBAL Invitational experiences.
 *
 * Publishing rule: only events with `verification: "verified"` render in
 * production. "sample" entries exist to exercise the layout in development
 * and are always visibly labelled. Never add dates, venues, speakers, or
 * attendance figures that have not been confirmed.
 */
const events: GlobalEvent[] = [
  {
    slug: "the-global-invitation-san-antonio-2027",
    title: "GLOBAL Invitational — San Antonio 2027",
    format: "Flagship Gathering",
    tagline: "Where Capital Meets Opportunity",
    location: eventDetails.location,
    venue: "Golf day at Briggs Ranch Golf Club",
    dateLabel: eventDetails.dates,
    startDate: eventDetails.golfIso,
    endDate: eventDetails.summitEndIso,
    summary:
      `Golf at Briggs Ranch on February 3. The Future in Finance Summit on February 4–5. Solo golf ${usd(ticketOptions.solo.amount)}; two-person teams ${usd(ticketOptions.team.amount)}. All golf packages include two-day Summit access and their listed accommodation and hospitality.`,
    description: [
      "GLOBAL Invitational is the flagship gathering of the GLOBAL Invitational community: three days in San Antonio bringing competitive golf together with financial education, professional connections, and an exhibitor marketplace.",
      "Day one brings a selective field of 40 two-person teams to Briggs Ranch for competitive golf. The two-day Summit on February 4–5 is planned around finance keynotes, panels, educational workshops, a marketplace, and an evening reception. Session timings, speakers, and the Summit venue remain subject to confirmation.",
      "Participation is curated and by invitation. The program, speakers, and summit-day venue will be announced as they are confirmed.",
    ],
    image: {
      src: "/images/briggs-aerial.webp",
      alt: "Golden-hour aerial view of the course and casitas at Briggs Ranch Golf Club",
    },
    visibility: "invitation-only",
    status: "announced",
    verification: "verified",
    cta: {
      label: "Explore San Antonio 2027",
      href: "/invitation/experiences/the-global-invitation-san-antonio-2027",
    },
    highlights: [
      { label: "Format", value: "Three days", note: "Golf Feb 3 · Summit Feb 4–5" },
      { label: "Team entry", value: usd(ticketOptions.team.amount), note: "Two golfers · February 3 stay included" },
      { label: "Golf field", value: "40 teams", note: "80 players, curated pairings" },
      { label: "Registration", value: "Subject to approval", note: "Solo or team entry through Friendly Sky" },
    ],
    agenda: [
      {
        label: "Day One",
        title: "The Invitational",
        items: [
          "18-hole golf at Briggs Ranch Golf Club for up to 40 two-person teams",
          "Applications, participant qualification, and registration managed by Friendly Sky",
          "Golf-day food, beverages, and awards dinner included in the listed golf packages",
          "Competition format and official rules to be announced",
          "Charitable program subject to approved funding and rules",
        ],
      },
      {
        label: "Days Two & Three",
        title: "Future in Finance Summit — proposed program",
        items: [
          "Keynotes and panels across ten foundational finance topics",
          "Educational workshops, including a proposed DeFi lending session",
          "Marketplace access during planned lunch and networking periods",
          "Separate screened investment presentations, with applicable disclosures",
          "Opening-day reception proposed from 6:30 p.m.; February 5 schedule to follow",
        ],
      },
    ],
    themes: summitPillars.map(pillar => pillar.title),
    salonThemes: [
      "Private credit",
      "Tokenized assets",
      "Family office strategy",
      "Stablecoin infrastructure",
      "Digital wealth",
      "Real estate capital",
      "Latin American investment landscape",
    ],
    audience: [
      "Family offices",
      "Accredited and high-net-worth investors",
      "Asset managers",
      "Wealth advisors",
      "Financial institutions",
      "FinTech leaders",
      "Digital asset infrastructure firms",
      "Founders",
    ],
    partnerTiers: [
      "Title Partner",
      "Presenting Partner",
      "Capital Markets Partner",
      "Digital Infrastructure Partner",
      "Custody Partner",
      "Golf Partner",
      "Hospitality Partner",
      "Experience Partner",
    ],
    notes: [
      "Speakers and participants will be announced as they are confirmed.",
      "Salon access is limited and is not included automatically with summit attendance.",
      "The Summit venue, speakers, session timings, and program details remain subject to confirmation.",
      "Participation does not constitute an offer of, or solicitation for, any security or investment.",
    ],
  },

  /* ---------------------------------------------------- Development samples */
  {
    slug: "sample-leadership-dinner",
    title: "Sample — Private Leadership Dinner",
    format: "Private Dinner",
    location: "Location to be confirmed",
    dateLabel: "Date to be confirmed",
    summary:
      "Sample content for layout review only. Illustrates how an intimate, invitation-only dinner would appear in the experiences program.",
    description: ["Sample content for layout review only. This is not a real event."],
    image: { src: "/images/event-dining.webp", alt: "A set dinner table in a softly lit dining room" },
    visibility: "invitation-only",
    status: "announced",
    verification: "sample",
    cta: { label: "Inquire", href: "/contact?topic=membership" },
  },
  {
    slug: "sample-public-forum",
    title: "Sample — Open Forum Session",
    format: "Leadership Forum",
    location: "Location to be confirmed",
    dateLabel: "Date to be confirmed",
    summary:
      "Sample content for layout review only. Illustrates how a public, registration-based forum session would appear alongside invitation-only experiences.",
    description: ["Sample content for layout review only. This is not a real event."],
    image: { src: "/images/conference.webp", alt: "An audience seated in a darkened conference hall" },
    visibility: "public",
    status: "requests-open",
    verification: "sample",
    cta: { label: "Register interest", href: "/contact?topic=general" },
  },
];

const showSamples = process.env.NODE_ENV !== "production";

/** Events approved for display in the current environment. */
export function getEvents(): GlobalEvent[] {
  return events.filter((e) => e.verification === "verified" || showSamples);
}

export function getEvent(slug: string): GlobalEvent | undefined {
  return getEvents().find((e) => e.slug === slug);
}

export function getFlagshipEvent(): GlobalEvent | undefined {
  return getEvent("the-global-invitation-san-antonio-2027");
}

export const visibilityLabel: Record<GlobalEvent["visibility"], string> = {
  public: "Public",
  "invitation-only": "Invitation only",
};

export const statusLabel: Record<GlobalEvent["status"], string> = {
  announced: "Announced",
  "requests-open": "Requests open",
  waitlist: "Waitlist",
  closed: "Closed",
  concluded: "Concluded",
};
