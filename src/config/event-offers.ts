/** Approved public offer. All amounts are USD cents; inventory is not inferred here. */
export const eventDetails = {
  name: "GLOBAL Invitational", edition: "San Antonio 2027", location: "San Antonio, Texas",
  dates: "February 3–5, 2027", golfDate: "February 3, 2027", summitDate: "February 4–5, 2027",
  summitOpeningDate: "February 4, 2027", summitEndIso: "2027-02-05",
  golfIso: "2027-02-03", summitIso: "2027-02-04",
  startsAt: "2027-02-03T00:00:00-06:00", course: "Briggs Ranch Golf Club",
  teamCapacity: 40, golferCapacity: 80,
  hospitality: { amount: 100000, availability: "Limited availability · confirmed separately from golf capacity", inclusions: ["Overnight accommodation", "Dinner"] },
} as const;

export const summitBenefits = ["Main-stage keynotes and panels", "Educational workshops", "Exhibitor marketplace access", "General networking"] as const;
export const summitPassPrices = { oneDay: 49900, twoDay: 80000 } as const;
export const membershipBenefits = ["Access to four summits, beginning with San Antonio", "Personalized introductions", "Curated matchmaking", "Private networking", "Ongoing community access", "Exclusive access to designated private rooms", "Closed-door discussions", "VIP networking experiences"] as const;
export const ticketOptions = {
  solo: { name: "Solo Golf Entry", amount: 400000, date: eventDetails.dates, description: "One golf tournament admission and one Future in Finance Summit admission.", inclusions: ["Golf tournament admission", "Future in Finance Summit admission"] },
  soloHospitality: { name: "Solo Golf with Hospitality", amount: 500000, date: eventDetails.dates, description: "One golf entry and Summit admission, plus overnight accommodation and dinner.", inclusions: ["Golf tournament admission", "Future in Finance Summit admission", ...eventDetails.hospitality.inclusions] },
  team: { name: "Two-Person Golf Team", amount: 800000, date: eventDetails.dates, description: "Golf admission for two players and two Future in Finance Summit admissions. Hospitality is selected individually.", inclusions: ["Golf admission for two players", "Two Future in Finance Summit admissions"] },
  summit: { name: "Basic Summit Pass", amount: summitPassPrices.oneDay, date: eventDetails.summitDate, description: "$499 for one day: choose February 4 or February 5, 2027. A two-day pass covering both days is $800 per person. Select your pass on Friendly Sky.", inclusions: summitBenefits },
  gcn: { name: "Global Capital Network", amount: 120000, date: "12-month membership", description: "A professional relationship network, separate from individual event admission.", inclusions: membershipBenefits },
} as const;
export type TicketProduct = keyof typeof ticketOptions;
export function usd(cents: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: cents % 100 === 0 ? 0 : 2 }).format(cents / 100);
}
export function teamPrice(hospitalitySelections: 0 | 1 | 2) {
  if (![0, 1, 2].includes(hospitalitySelections)) throw new RangeError("Choose hospitality for zero, one, or two golfers.");
  return ticketOptions.team.amount + hospitalitySelections * eventDetails.hospitality.amount;
}
