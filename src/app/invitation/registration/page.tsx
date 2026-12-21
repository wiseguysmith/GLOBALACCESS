import { buildMetadata } from "@/lib/seo";
import { CompactHero } from "@/components/sections/CompactHero";
import { EventOffers, MembershipComparison } from "@/components/sections/EventOffers";
import { eventDetails } from "@/config/event-offers";
export const dynamic = "force-dynamic";
export const metadata = buildMetadata({ title: "Registration — GLOBAL Invitational & GCN", description: "Compare golf packages, included stays, the Basic Summit Pass, and Global Capital Network membership. Registration is managed by Friendly Sky.", path: "/invitation/registration" });
export default function RegistrationPage() { return <>
 <CompactHero eyebrow="GLOBAL Invitational · Official registration pathways" title={<>Choose your <span className="serif-accent text-gold">experience.</span></>} lede={<p>{eventDetails.dates} · {eventDetails.location}. Golf, Summit access, and a year of professional connection. Applications, qualification, payment, and admission confirmation are managed by Friendly Sky.</p>} />
 <section className="bg-ivory py-16 sm:py-24"><div className="container-x"><h2 className="text-headline mb-10">Passes, golf & hospitality.</h2><EventOffers products={["team","teamStay","solo","celebrity"]}/><h2 className="text-headline mt-20 mb-8">Summit passes & membership.</h2><EventOffers products={["summit","gcn"]}/><h2 className="text-headline mt-20 mb-8">One Summit or a year of connection?</h2><MembershipComparison /></div></section>
 </>; }
