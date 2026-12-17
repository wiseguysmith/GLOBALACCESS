import type { TicketProduct } from "@/config/event-offers";

// Supply only organizer-verified public Friendly Sky URLs. Never put keys here.
export function friendlySkyDestinations(): Record<TicketProduct, string | null> {
  return {
    solo: verifiedPublicUrl(process.env.FRIENDLY_SKY_SOLO_URL),
    soloHospitality: verifiedPublicUrl(process.env.FRIENDLY_SKY_SOLO_HOSPITALITY_URL),
    team: verifiedPublicUrl(process.env.FRIENDLY_SKY_TEAM_URL),
    summit: verifiedPublicUrl(process.env.FRIENDLY_SKY_SUMMIT_URL),
    gcn: verifiedPublicUrl(process.env.FRIENDLY_SKY_MEMBERSHIP_URL),
  };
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
