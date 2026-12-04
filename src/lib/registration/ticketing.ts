export const ticketOptions = {
  summit: { name: "Basic Summit Pass", amount: 49900, date: "February 4, 2027", description: "One day at the Future in Finance Summit in San Antonio." },
  gcn: { name: "Global Capital Network", amount: 120000, date: "Membership begins February 4, 2027", description: "Twelve months of membership, personalized introductions and matchmaking, and four Summits beginning with San Antonio." },
  solo: { name: "Solo Golf Entry", amount: 500000, date: "February 3–4, 2027", description: "Golf at Briggs Ranch and one Basic Summit Pass. GLOBAL pairs approved solo golfers into two-person teams." },
  team: { name: "Two-Person Golf Team", amount: 1000000, date: "February 3–4, 2027", description: "Golf at Briggs Ranch and two Basic Summit Passes. Pay together or use two linked payments." },
} as const;

export type TicketProduct = keyof typeof ticketOptions;
export const reviewHours = 48;
export const splitPaymentHours = 48;

export function usd(cents: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: cents % 100 === 0 ? 0 : 2 }).format(cents / 100);
}

export type RefundReason = "buyer_cancellation" | "declined" | "event_canceled" | "event_postponed" | "no_golf_spot" | "split_expired";

export function refundAmount(paid: number, reason: RefundReason, daysBeforeEvent: number) {
  if (reason !== "buyer_cancellation") return paid;
  if (daysBeforeEvent > 60) return null;
  if (daysBeforeEvent > 30) return Math.round(paid * 0.9);
  if (daysBeforeEvent >= 7) return Math.round(paid * 0.5);
  return 0;
}
