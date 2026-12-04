import { buildMetadata } from "@/lib/seo";
import { reviewHours, splitPaymentHours, ticketOptions, usd, type TicketProduct } from "@/lib/registration/ticketing";
import { TicketingPreview } from "./staging/TicketingPreview";

export const metadata = buildMetadata({
  title: "San Antonio 2027 Passes and Golf Entry",
  description: "Explore Summit passes, Global Capital Network membership, and golf entry for the GLOBAL Invitational.",
  path: "/invitation/registration",
});

const comparisons: { product: TicketProduct; summit: string; golf: string; extra: string }[] = [
  { product: "gcn", summit: "Four Summits, starting February 4 in San Antonio", golf: "Separate entry", extra: "12 months of membership and personalized introductions and matchmaking" },
  { product: "summit", summit: "One pass for February 4", golf: "Separate entry", extra: "One-day Summit access" },
  { product: "solo", summit: "One Basic Summit Pass for February 4", golf: "One golfer at Briggs Ranch on February 3", extra: "GLOBAL matches approved solo golfers into teams" },
  { product: "team", summit: "Two Basic Summit Passes for February 4", golf: "Two golfers at Briggs Ranch on February 3", extra: "One payment or two linked payments" },
];

export default function RegistrationPage() {
  return (
    <>
      <TicketingPreview publicPreview />
      <section className="border-t border-navy/15 bg-ivory py-12 sm:py-16" aria-labelledby="compare-passes">
        <div className="container-x">
          <h2 id="compare-passes" className="text-headline text-ink">Compare passes and golf entry</h2>
          <div className="mt-6 overflow-x-auto rounded-sm border border-navy/15" role="region" aria-labelledby="compare-passes" tabIndex={0}>
            <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>{["Option", "Price", "Summit access", "Golf", "Also included"].map((label) => <th key={label} scope="col" className="px-4 py-3 font-semibold">{label}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-navy/15 bg-white">
                {comparisons.map(({ product, summit, golf, extra }) => (
                  <tr key={product}>
                    <th scope="row" className="px-4 py-4 font-semibold text-ink">{ticketOptions[product].name}</th>
                    <td className="whitespace-nowrap px-4 py-4 font-medium text-gold-ink">{usd(ticketOptions[product].amount)}{product === "gcn" ? " / year" : product === "team" ? " / team" : ""}</td>
                    <td className="px-4 py-4">{summit}</td>
                    <td className="px-4 py-4">{golf}</td>
                    <td className="px-4 py-4">{extra}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h2 className="mt-12 font-display text-2xl text-ink">How registration will work</h2>
          <ol className="mt-5 grid gap-4 sm:grid-cols-3">
            {[
              ["Pay when sales open", "A payment receipt shows your order is pending review. With split golf payments, the second golfer has " + splitPaymentHours + " hours to pay. If the deadline is missed, the first golfer gets a full refund."],
              ["GLOBAL reviews your order", "We aim to review fully paid orders within " + reviewHours + " hours. If GLOBAL declines your order, you receive a full refund."],
              ["Receive your admission", "Approved guests receive admission details. GLOBAL will match approved solo golfers into teams and issue a full refund if a spot is unavailable."],
            ].map(([title, description]) => (
              <li key={title} className="border-t-2 border-gold bg-white p-5">
                <h3 className="font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{description}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm text-slate">Online payments are closed. Inquiries are open by email.</p>
        </div>
      </section>
    </>
  );
}
