/** Approved public offer. All amounts are USD cents; inventory is not inferred here. */
export const eventDetails = {
  name: "GLOBAL Invitational", edition: "San Antonio 2027", location: "San Antonio, Texas",
  dates: "February 3–5, 2027", golfDate: "February 3, 2027", summitDate: "February 4–5, 2027",
  summitOpeningDate: "February 4, 2027", summitEndIso: "2027-02-05",
  golfIso: "2027-02-03", summitIso: "2027-02-04",
  startsAt: "2027-02-03T00:00:00-06:00", course: "Briggs Ranch Golf Club",
  teamCapacity: 40, golferCapacity: 80,
} as const;

export const summitBenefits = ["Main-stage keynotes and panels", "Educational workshops", "Exhibitor marketplace access", "General networking"] as const;
export const summitPassPrices = { oneDay: 49900, twoDay: 80000 } as const;
export const membershipBenefits = ["Access to four summits, beginning with San Antonio", "Personalized introductions", "Curated matchmaking", "Private networking", "Ongoing community access", "Exclusive access to designated private rooms", "Closed-door discussions", "VIP networking experiences"] as const;
export const golfProducts = ["team", "teamStay", "solo", "celebrity"] as const;
export const golfPackages = {
  team: { name: "Twosome Package", amount: 800000, perPersonAmount: 400000, players: 2, date: eventDetails.dates, description: "Two golfers at Briggs Ranch, with a private casita room for each player on February 3 and two-day Summit access for both.", inclusions: ["Private casita room for each player at Briggs Ranch on February 3", "All-inclusive golf day: food and drink", "Awards dinner", "Night putting", "Two-day Summit pass for both players: February 4 and 5", "Closing event"] },
  teamStay: { name: "Twosome Stay (all-inclusive) Package", amount: 1000000, perPersonAmount: 500000, players: 2, date: eventDetails.dates, description: "The golf team experience with the stay arrangements listed by Friendly Sky for two players.", inclusions: ["Golf team experience, including awards dinner and night putting", "One room for two at Briggs Ranch on February 3", "One double room for two in the event hotel block for February 4–5", "All-inclusive event food and beverage", "Two-day Summit pass for both players: February 4 and 5", "Closing event"] },
  solo: { name: "Individual Golfer Package", amount: 500000, perPersonAmount: 500000, players: 1, date: eventDetails.dates, description: "Enter individually and be placed on a team by GLOBAL, with a private casita room on February 3 and a two-day Summit pass.", inclusions: ["Team placement by GLOBAL", "Private casita room on February 3", "All-inclusive golf day", "Awards dinner", "Two-day Summit pass: February 4 and 5", "Closing event"] },
  celebrity: { name: "Celebrity Pairing Package", amount: 1000000, perPersonAmount: 1000000, players: 1, date: eventDetails.dates, description: "A round of golf paired with a former professional athlete or celebrity, with a private casita room and a two-day Summit pass.", inclusions: ["Golf paired with a former professional athlete or celebrity", "Private casita room on February 3", "All-inclusive event food and beverage", "Awards dinner", "Two-day Summit pass: February 4 and 5", "Closing event"] },
} as const;
export const ticketOptions = {
  ...golfPackages,
  summit: { name: "Basic Summit Pass", amount: summitPassPrices.oneDay, date: eventDetails.summitDate, description: "$499 for one day: choose February 4 or February 5, 2027. A two-day pass covering both days is $800 per person. Select your pass on Friendly Sky.", inclusions: summitBenefits },
  gcn: { name: "Global Capital Network", amount: 120000, date: "12-month membership", description: "A professional relationship network, separate from individual event admission.", inclusions: membershipBenefits },
} as const;
export type TicketProduct = keyof typeof ticketOptions;
export type GolfProduct = keyof typeof golfPackages;
export function isGolfProduct(product: TicketProduct): product is GolfProduct {
  return (golfProducts as readonly string[]).includes(product);
}
export function usd(cents: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: cents % 100 === 0 ? 0 : 2 }).format(cents / 100);
}
