import Link from "next/link";
import { eventDetails, ticketOptions, summitPassPrices, usd, teamPrice, type TicketProduct } from "@/config/event-offers";
import { siteConfig } from "@/config/site";
import { friendlySkyDestinations, friendlySkyInstructions, registrationWorkflow } from "@/lib/registration/friendly-sky";
import { TeamHospitalityEstimate } from "./TeamHospitalityEstimate";

export function EventOffers({ products = ["solo", "soloHospitality", "team", "summit", "gcn"] }: { products?: TicketProduct[] }) {
  const destinations = friendlySkyDestinations();
  return <>
    <div className="offer-grid">{products.map((product) => {
      const offer = ticketOptions[product];
      const destination = destinations[product];
      return <article key={product} id={product} className="offer-card">
        <p className="eyebrow text-gold-ink">{offer.date}</p><h3>{offer.name}</h3>
        <p className="offer-price">{usd(offer.amount)}<span>{product === "gcn" ? " / year" : product === "team" ? " / team" : product === "summit" ? " / person · one day" : " / person"}</span></p>
        {product === "summit" && <p className="offer-note"><strong>{usd(summitPassPrices.twoDay)} / person for both days</strong></p>}
        <p>{offer.description}</p><ul>{offer.inclusions.map((item) => <li key={item}>{item}</li>)}</ul>
        {product === "team" && <><p className="offer-note">Hospitality: none {usd(teamPrice(0))} · one golfer {usd(teamPrice(1))} · both golfers {usd(teamPrice(2))}.</p><TeamHospitalityEstimate /></>}
        {(product === "soloHospitality" || product === "team") && <p className="offer-note">{eventDetails.hospitality.availability}. Accommodation dates, allocation, and terms will be supplied through registration.</p>}
        <a className="event-button mt-6" href={destination ?? `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(`${eventDetails.edition} | ${offer.name}`)}`}>{destination ? ["solo", "soloHospitality", "team"].includes(product) ? "View golf packages & purchase" : product === "summit" ? "View Summit passes & purchase" : `Continue with Friendly Sky — ${offer.name}` : `Inquire about ${offer.name}`}</a>
        <p className="offer-note">{destination ? friendlySkyInstructions(product) : "This package is not connected to online registration yet. Email inquiries do not reserve admission or collect payment."}</p>
      </article>;
    })}</div>
    <div className="offer-provider"><h3>One official registration pathway.</h3><p>{registrationWorkflow}</p><p>Every golfer receives Summit admission. Hospitality is an optional {usd(eventDetails.hospitality.amount)} per golfer and has its own availability. GCN membership is a separate 12-month relationship network; it does not include golf or hospitality.</p><Link href="/invitation/event-terms">Event terms and registration support</Link></div>
  </>;
}

export function MembershipComparison() {
  return <div className="overflow-x-auto rounded-sm border border-navy/15" role="region" aria-label="Summit pass and membership comparison" tabIndex={0}><table className="w-full min-w-[34rem] text-left text-sm"><thead className="bg-navy text-white"><tr><th scope="col" className="p-5">Access</th><th scope="col" className="p-5">Summit passes · {usd(summitPassPrices.oneDay)} / {usd(summitPassPrices.twoDay)}</th><th scope="col" className="p-5">GCN · {usd(ticketOptions.gcn.amount)} / year</th></tr></thead><tbody className="divide-y divide-navy/15 bg-white">{[
    ["Duration", "One day: $499 · Both days: $800", "12 months"], ["Summits", "San Antonio: choose February 4, February 5, or both", "Four summits, beginning with San Antonio"], ["Main stage, workshops & marketplace", "Included", "Included at covered summits"], ["Networking", "General networking", "Private networking and ongoing community access"], ["Introductions & matchmaking", "Not included", "Personalized introductions and curated matchmaking"], ["Exclusive experiences", "Not included", "Designated private rooms, closed-door discussions, VIP networking"], ["Golf & hospitality", "Separate entry / upgrade", "Separate entry / upgrade"],
  ].map((row) => <tr key={row[0]}><th scope="row" className="p-5 font-medium">{row[0]}</th><td className="p-5">{row[1]}</td><td className="p-5">{row[2]}</td></tr>)}</tbody></table></div>;
}
