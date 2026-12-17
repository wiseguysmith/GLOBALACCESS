import { ticketOptions, usd } from "../../config/event-offers.ts";
import type { TicketProduct } from "@/config/event-offers";

// Verified by inspecting the public event portal and its product listings.
// These are package-group URLs, not invented product-specific checkout links.
export const publishedFriendlySkyOptions = {
  team: "https://events.globalaccess.live/event/global-invitational-charity-golf-challenge-02-03-2027-1200/package?e=q90&pg=kw16",
  summit: "https://events.globalaccess.live/event/global-invitational-the-future-in-finance-summit-02-04-2027-0900/package?e=q90&pg=qz20",
} as const;
// Explicit environment overrides (including a blank value to disable) take priority.
export function friendlySkyDestinations(): Record<TicketProduct, string | null> {
  return {
    solo: verifiedPublicUrl(process.env.FRIENDLY_SKY_SOLO_URL),
    soloHospitality: verifiedPublicUrl(process.env.FRIENDLY_SKY_SOLO_HOSPITALITY_URL),
    team: verifiedPublicUrl(process.env.FRIENDLY_SKY_TEAM_URL ?? publishedFriendlySkyOptions.team),
    summit: verifiedPublicUrl(process.env.FRIENDLY_SKY_SUMMIT_URL ?? publishedFriendlySkyOptions.summit),
    gcn: verifiedPublicUrl(process.env.FRIENDLY_SKY_MEMBERSHIP_URL),
  };
}
export function friendlySkyInstructions(product: TicketProduct): string {
  if (product === "team") return `On Friendly Sky, select “Twosome Package”: ${usd(ticketOptions.team.amount / 2)} per person for two golfers (${usd(ticketOptions.team.amount)} total). This link is for base team entry. Other packages are listed there; the existing stay packages do not yet match our optional hospitality offer. Contact us about hospitality upgrades.`;
  if (product === "summit") return `On Friendly Sky, select “Summit Pass (Basic)” at ${usd(ticketOptions.summit.amount)} per person. The current listing offers open purchase with optional attendee profile questions. Follow the provider’s current instructions and terms.`;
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
