import { eventDetails, ticketOptions, summitPassPrices, teamPrice, usd } from "./event-offers.ts";
export const SAN_ANTONIO_PATH = "/invitation/experiences/the-global-invitation-san-antonio-2027";
// Count down to the start of the event day in San Antonio, independent of tee time.
export const SAN_ANTONIO_EVENT_DAY = eventDetails.startsAt;
export const TEAM_APPLICATION_PATH = "/invitation/registration#team";
// Replace null values with organizer-approved copy when the format is finalized.
export const tournamentDetails: { label: string; value: string | null }[] = [
  { label: "Tournament format", value: null },
  { label: "Handicap requirements", value: null },
  { label: "Scoring & tie-breaks", value: null },
  { label: "Official competition rules", value: null },
];
export const tournamentDetailsPending = tournamentDetails.some(detail => !detail.value);
// Owner/counsel review must change these deliberately, with supporting evidence.
// Venue-photo commercial permission confirmed by owner in chat, November 17, 2026.
export const publicEventApprovals = { charityGuarantee: false, bundledHospitality: false, lodgingTerms: false, venueImages: true, summitPrice: false };
export const eventFaqs = [
 ["Can I enter alone or as a team?", `Solo Golf Entry is ${usd(ticketOptions.solo.amount)}. A two-person team is ${usd(ticketOptions.team.amount)}. All golf entrants receive Future in Finance Summit admission. Friendly Sky handles applications and qualification; solo pairing arrangements will be confirmed through the official pathway.`],
 ["What does hospitality add?", `The optional ${usd(eventDetails.hospitality.amount)} per golfer upgrade includes overnight accommodation and dinner. Solo Golf with Hospitality is ${usd(ticketOptions.soloHospitality.amount)}. Teams: ${usd(teamPrice(0))} without upgrades, ${usd(teamPrice(1))} with one upgrade, or ${usd(teamPrice(2))} with two upgrades.`],
 ["Is hospitality availability the same as golf capacity?", "No. Golf capacity is 40 two-person teams / 80 golfers. Hospitality availability is tracked separately. Golf entry does not independently secure accommodation. Availability, allocation, dates, and terms must be confirmed through registration."],
 ["Will the golf be competitive?", "Yes. Selective entry and meaningful competition remain central. " + (tournamentDetailsPending ? "Tournament format, handicap requirements, scoring, and official competition rules will be announced once finalized." : tournamentDetails.map(detail => `${detail.label}: ${detail.value}`).join(". "))],
 ["Can I attend only the Summit?", `The Basic Summit Pass is ${usd(summitPassPrices.oneDay)} for one day: February 4 or February 5, 2027. A two-day pass covering both days is ${usd(summitPassPrices.twoDay)} per person. It includes main-stage keynotes and panels, educational workshops, exhibitor marketplace access, and general networking. Golf and hospitality are separate.`],
 ["How is GCN membership different?", `Global Capital Network is ${usd(ticketOptions.gcn.amount)} per year for a 12-month professional relationship network. Benefits include four summits beginning with San Antonio, personalized introductions, curated matchmaking, private networking, ongoing community access, designated private rooms, closed-door discussions, and VIP networking experiences. Membership does not guarantee investments, fundraising, transactions, or capital access.`],
 ["Who manages registration and payment?", "Friendly Sky provides the white-label ticketing platform and manages applications, participant qualification, registration, payment, and admission confirmation. Follow the official provider instructions. If a pathway is unavailable, email the event team; an inquiry is not an admission confirmation."],
 ["Where is the Summit?", "The February 4–5 Future in Finance Summit is in San Antonio. Its venue will be published when confirmed."],
 ["What is planned for the Summit day?", "The proposed program includes keynotes, panels, educational workshops, marketplace networking, and a reception. The existing opening-day proposal for February 4 lists registration at 8:00–9:00 a.m., the main program at 9:00 a.m.–6:00 p.m., and a reception from 6:30 p.m. The February 5 schedule will be announced when finalized. A one-day pass costs $499; a pass for both days costs $800. Local times, speakers, venue, and the final schedule remain subject to confirmation."],
 ["What are the cancellation and transfer terms?", "Final organizer-approved terms will be supplied through the official registration pathway before purchase. No refund percentage, review deadline, split-payment deadline, or transfer entitlement is promised on this website."],
 ["Are speakers, partners, or broadcasts confirmed?", "Only confirmed commitments will be announced. Finance Street is a planned podcast and interview initiative. No guest, outlet, broadcaster, or sponsorship entitlement is promised."],
];
