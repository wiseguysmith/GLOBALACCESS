import { golfPackages, isGolfProduct, summitPassPrices, usd } from "../../config/event-offers.ts";
import type { TicketProduct } from "@/config/event-offers";

// Verified by inspecting the public event portal and its product listings.
// These are package-group URLs, not invented product-specific checkout links.
export const publishedFriendlySkyOptions = {
  team: "https://events.globalaccess.live/event/global-invitational-charity-golf-challenge-02-03-2027-1200/package?e=q90&pg=kw16",
  summit: "https://events.globalaccess.live/event/global-invitational-the-future-in-finance-summit-02-04-2027-0900/package?e=q90&pg=qz20",
  gcn: "https://events.globalaccess.live/event/global-invitational-the-future-in-finance-summit-02-04-2027-0900/vip--global-capital-network--stay-concierge-one-per-attendee/seg?e=q90",
} as const;
// Owner approved the current one-day / two-day pricing after reviewing the live listing.
export const providerSummitCoverageConfirmed = true;
// Explicit environment overrides (including a blank value to disable) take priority.
export function friendlySkyDestinations(): Record<TicketProduct, string | null> {
  return {
    solo: verifiedPublicUrl(process.env.FRIENDLY_SKY_SOLO_URL ?? publishedFriendlySkyOptions.team),
    teamStay: verifiedPublicUrl(process.env.FRIENDLY_SKY_TEAM_STAY_URL ?? publishedFriendlySkyOptions.team),
    celebrity: verifiedPublicUrl(process.env.FRIENDLY_SKY_CELEBRITY_URL ?? publishedFriendlySkyOptions.team),
    team: verifiedPublicUrl(process.env.FRIENDLY_SKY_TEAM_URL ?? publishedFriendlySkyOptions.team),
    summit: providerSummitCoverageConfirmed ? verifiedPublicUrl(process.env.FRIENDLY_SKY_SUMMIT_URL ?? publishedFriendlySkyOptions.summit) : null,
    gcn: verifiedPublicUrl(process.env.FRIENDLY_SKY_MEMBERSHIP_URL ?? publishedFriendlySkyOptions.gcn),
  };
}
export function friendlySkyInstructions(product: TicketProduct): string {
  if (isGolfProduct(product)) {
    const offer = golfPackages[product];
    return `On Friendly Sky, select “${offer.name}” at ${usd(offer.perPersonAmount)} per person${offer.players === 2 ? ` (${usd(offer.amount)} total for two golfers)` : ""}. Confirm availability, room allocation, and current terms before payment.`;
  }
  if (product === "summit") return `On Friendly Sky, choose a One Day Summit Pass (${usd(summitPassPrices.oneDay)}) for February 4 or 5, or a Two Day Summit Pass (${usd(summitPassPrices.twoDay)}) for both days. The listing offers open purchase with optional attendee profile questions. Confirm current pricing and terms before payment.`;
  if (product === "gcn") return "On Friendly Sky, choose the $1,200 VIP + Global Capital Network Membership Upgrade for one year of membership. The $2,200 Stay Concierge option is separate. Membership is subject to GLOBAL team review; read the eligibility, refund, and package terms before payment.";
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
