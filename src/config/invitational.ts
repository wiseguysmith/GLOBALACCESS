import { eventDetails, ticketOptions, summitPassPrices, usd } from "./event-offers.ts";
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
 ["Can I enter alone or as a team?", `Individual Golfer Package is ${usd(ticketOptions.solo.amount)} and GLOBAL places you on a team. Twosome Package is ${usd(ticketOptions.team.perPersonAmount)} per person (${usd(ticketOptions.team.amount)} for two); Twosome Stay is ${usd(ticketOptions.teamStay.perPersonAmount)} per person (${usd(ticketOptions.teamStay.amount)} for two). Celebrity Pairing is ${usd(ticketOptions.celebrity.amount)} per person. All include two-day Summit access. Select your package on Friendly Sky.`],
 ["What accommodation is included?", "Twosome Package includes a private casita room for each player at Briggs Ranch on February 3. Individual Golfer and Celebrity Pairing packages also include a private casita room on February 3. Twosome Stay lists one room for two at Briggs Ranch on February 3 and one double room for two in the event hotel block for February 4–5. Confirm room allocation and terms on Friendly Sky."],
 ["Is hospitality availability the same as golf capacity?", "No. Golf capacity is 40 two-person teams / 80 golfers. Hospitality availability is tracked separately. Room arrangements follow the selected Friendly Sky package. Availability, allocation, dates, and terms must be confirmed through registration."],
 ["Will the golf be competitive?", "Yes. Selective entry and meaningful competition remain central. " + (tournamentDetailsPending ? "Tournament format, handicap requirements, scoring, and official competition rules will be announced once finalized." : tournamentDetails.map(detail => `${detail.label}: ${detail.value}`).join(". "))],
 ["Can I attend only the Summit?", `The Basic Summit Pass is ${usd(summitPassPrices.oneDay)} for one day: February 4 or February 5, 2027. A two-day pass covering both days is ${usd(summitPassPrices.twoDay)} per person. It includes main-stage keynotes and panels, educational workshops, exhibitor marketplace access, and general networking. Golf and hospitality are separate.`],
 ["How is GCN membership different?", `Global Capital Network is ${usd(ticketOptions.gcn.amount)} per year for a 12-month professional relationship network. Benefits include four summits beginning with San Antonio, personalized introductions, curated matchmaking, private networking, ongoing community access, designated private rooms, closed-door discussions, and VIP networking experiences. Membership does not guarantee investments, fundraising, transactions, or capital access.`],
 ["Who manages registration and payment?", "Friendly Sky provides the white-label ticketing platform and manages applications, participant qualification, registration, payment, and admission confirmation. Follow the official provider instructions. If a pathway is unavailable, email the event team; an inquiry is not an admission confirmation."],
 ["Where is the Summit?", "The February 4–5 Future in Finance Summit is in San Antonio. Its venue will be published when confirmed."],
 ["What is planned for the Summit day?", "The proposed program includes keynotes, panels, educational workshops, marketplace networking, and a reception. The existing opening-day proposal for February 4 lists registration at 8:00–9:00 a.m., the main program at 9:00 a.m.–6:00 p.m., and a reception from 6:30 p.m. The February 5 schedule will be announced when finalized. A one-day pass costs $499; a pass for both days costs $800. Local times, speakers, venue, and the final schedule remain subject to confirmation."],
 ["What are the cancellation and transfer terms?", "Final organizer-approved terms will be supplied through the official registration pathway before purchase. No refund percentage, review deadline, split-payment deadline, or transfer entitlement is promised on this website."],
 ["Are speakers, partners, or broadcasts confirmed?", "Only confirmed commitments will be announced. Finance Street is a planned podcast and interview initiative. No guest, outlet, broadcaster, or sponsorship entitlement is promised."],
];
