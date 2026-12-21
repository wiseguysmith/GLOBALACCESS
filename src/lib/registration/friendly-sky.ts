import { ticketOptions, summitPassPrices, usd } from "../../config/event-offers.ts";
import type { TicketProduct } from "@/config/event-offers";

// Verified by inspecting the public event portal and its product listings.
// These are package-group URLs, not invented product-specific checkout links.
export const publishedFriendlySkyOptions = {
  team: "https://events.globalaccess.live/event/global-invitational-charity-golf-challenge-02-03-2027-1200/package?e=q90&pg=kw16",
  summit: "https://events.globalaccess.live/event/global-invitational-the-future-in-finance-summit-02-04-2027-0900/package?e=q90&pg=qz20",
} as const;
// Owner approved the current one-day / two-day pricing after reviewing the live listing.
export const providerSummitCoverageConfirmed = true;
// Explicit environment overrides (including a blank value to disable) take priority.
export function friendlySkyDestinations(): Record<TicketProduct, string | null> {
  return {
    solo: verifiedPublicUrl(process.env.FRIENDLY_SKY_SOLO_URL ?? publishedFriendlySkyOptions.team),
    soloHospitality: verifiedPublicUrl(process.env.FRIENDLY_SKY_SOLO_HOSPITALITY_URL ?? publishedFriendlySkyOptions.team),
    team: verifiedPublicUrl(process.env.FRIENDLY_SKY_TEAM_URL ?? publishedFriendlySkyOptions.team),
    summit: providerSummitCoverageConfirmed ? verifiedPublicUrl(process.env.FRIENDLY_SKY_SUMMIT_URL ?? publishedFriendlySkyOptions.summit) : null,
    gcn: verifiedPublicUrl(process.env.FRIENDLY_SKY_MEMBERSHIP_URL),
  };
}
export function friendlySkyInstructions(product: TicketProduct): string {
  if (product === "team") return `On Friendly Sky, review “Twosome Package”: ${usd(ticketOptions.team.amount / 2)} per person for two golfers (${usd(ticketOptions.team.amount)} total). Select your package and confirm current inclusions, accommodation, availability, and terms before payment.`;
  if (product === "solo" || product === "soloHospitality") return "This opens the golf package selection page. Review the Individual Golfer Package and other available options; Friendly Sky currently lists individual golf at $5,000. Confirm the package price, hospitality inclusions, and terms before payment.";
  if (product === "summit") return `On Friendly Sky, choose a One Day Summit Pass (${usd(summitPassPrices.oneDay)}) for February 4 or 5, or a Two Day Summit Pass (${usd(summitPassPrices.twoDay)}) for both days. The listing offers open purchase with optional attendee profile questions. Confirm current pricing and terms before payment.`;
  return "Continue for the provider’s current instructions, availability, and terms.";
}
export function verifiedPublicUrl(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.hostname === "localhost" || url.hostname === "127.0.0.1") return null;
    return url.toString();
  } catch { return null; }
}
export function registrationHref(product: TicketProduct): string {
  return friendlySkyDestinations()[product] ?? `/invitation/registration#${product}`;
}
export const registrationWorkflow = "Friendly Sky manages applications, participant qualification, registration, payment, and admission confirmation. Follow the instructions provided in the official registration pathway; an inquiry does not reserve admission.";
