import { EventPeople, EventPartnerLogos } from "./EventPeople";
import { EventOffers, MembershipComparison } from "./EventOffers";
import { eventDetails, ticketOptions, summitPassPrices, usd } from "@/config/event-offers";
import { registrationHref, registrationWorkflow } from "@/lib/registration/friendly-sky";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Flag, Plus } from "lucide-react";
import { publicEventApprovals, eventFaqs, tournamentDetails, tournamentDetailsPending } from "@/config/invitational";
import { SignatureGallery } from "./SignatureGallery";
import { SummitProgram } from "./SummitProgram";
import { SignatureMotion } from "./SignatureMotion";
import { InvitationalCountdown } from "./InvitationalCountdown";

export function InvitationalEvent() {
  return (
    <SignatureMotion>
      <section className="sg-hero" aria-label="GLOBAL Invitational San Antonio 2027">
        <Image className="sg-hero-image" src="/images/briggs-aerial.webp" alt="Golden light over the fairways and casitas at Briggs Ranch Golf Club in San Antonio" fill preload quality={80} sizes="100vw"/>
        <div className="sg-hero-shade"/>
        <div className="sg-hero-inner">
          <div className="sg-edition-line"><Link href="/invitational">GLOBAL <em>Invitational</em></Link><span>San Antonio, Texas <i/> 2027 Edition</span></div>
          <div className="sg-hero-copy">
            <p className="sg-kicker"><span/> Selective entry. Meaningful competition.</p>
            <h1>A curated field.<br/><em>A competitive spirit.</em></h1>
            <div className="sg-hero-bottom">
              <div><p className="sg-hero-description">Forty two-person teams. Eighteen holes at Briggs Ranch.<br className="sg-desktop-break"/> Competitive golf followed by the Future in Finance Summit.</p><p className="sg-hero-entry">Golf from {usd(ticketOptions.solo.amount)} · Teams from {usd(ticketOptions.team.amount)}</p><div className="sg-hero-actions"><Link href={registrationHref("team")} className="sg-button">Explore golf entry <ArrowUpRight size={18}/></Link><Link href="/invitation/inquire/sponsor" className="sg-text-link">Explore Sponsorship <ArrowUpRight size={18}/></Link></div></div>
              <a className="sg-round-link" href="#people" aria-label="Meet the hosts, speakers and media"><span>Meet the people<br/>behind the event</span><span className="sg-circle"><ArrowDown size={25} strokeWidth={1.3} aria-hidden="true"/></span></a>
            </div>
          </div>
          <div className="sg-hero-footer"><span>Briggs Ranch Golf Club · Future in Finance Summit</span><span>{eventDetails.dates}</span></div>
        </div>
      </section>

      <div className="bg-midnight py-5">
        <div className="sg-container">
          <InvitationalCountdown />
          <Link href="/invitation/registration" className="event-button mt-4">Explore passes and golf entry <ArrowUpRight size={18} /></Link>
        </div>
      </div>

      <div className="sg-facts" aria-label="Event at a glance">
        <div><span>When</span><strong>{eventDetails.dates}</strong></div>
        <div><span>Where</span><strong>San Antonio<span>, Texas</span></strong></div>
        <div><span>The golf field</span><strong>40 teams<span> / 80 golfers</span></strong></div>
        <a href="#register"><span>Your team experience</span><strong>{usd(ticketOptions.team.amount)}<span> / two golfers</span></strong><ArrowUpRight size={22} strokeWidth={1.3}/></a>
      </div>

      <nav className="sg-subnav" aria-label="Event sections"><div className="sg-container"><a href="#people">Meet the people</a><a href="#people-media">Meet the media</a><a href="#golf">01 <span>The Invitational</span></a><a href="#competition">Competition details</a><a href="#summit">02 <span>The Summit</span></a><a href="#summit-program">Program preview</a><a href="#gcn">GCN experiences</a><a href="#media">Media opportunities</a><a href="#event-partners">Sponsors & partners</a><a href="#register" className="sg-subnav-cta">Registration <ArrowUpRight size={16}/></a></div></nav>

      <section id="overview" className="sg-intro sg-container">
        <div className="sg-margin-note"><span className="sg-kicker">The San Antonio edition</span><p>Good company.<br/>Shared perspective.<br/>A world of possibility.</p><span className="sg-tiny-mark" aria-hidden="true">G / I</span></div>
        <div><h2>Some conversations<br/>deserve a <em>different setting.</em></h2><div className="sg-intro-body"><p>A round at a remarkable private course. A room of people thinking about what comes next. The GLOBAL Invitational brings both together.</p><p>Join a curated gathering of investors, family offices, founders, advisors, and financial-market leaders for three connected days in San Antonio. Relationships begin on the fairway. The conversation continues at the Future in Finance Summit.</p></div></div>
      </section>

      <EventPeople/>

      <section id="golf" className="sg-golf">
        <div className="sg-golf-photo"><Image src="/images/briggs-green.webp" alt="A flag on the second green at Briggs Ranch framed by oak trees and the evening sky" fill quality={80} sizes="(min-width: 900px) 55vw, 100vw"/><span className="sg-image-caption">Briggs Ranch Golf Club · San Antonio</span></div>
        <div className="sg-golf-story">
          <div className="sg-day-marker"><span>01</span><p>Wednesday<br/><strong>{eventDetails.golfDate}</strong></p><Flag size={21} strokeWidth={1.1}/></div>
          <p className="sg-kicker">The Golf Invitational</p>
          <h2>An extraordinary round.<br/><em>An extraordinary room.</em></h2>
          <p>Briggs Ranch. A private Tom Fazio design in the Texas Hill Country. A field of 40 two-person teams, and the space to make a conversation count.</p>
          <p>Expect meaningful competition alongside considered connections. Applications and participant qualification are managed through Friendly Sky, bringing a selective field together for 18 holes of competitive golf and the following day’s Summit.</p>
          <div className="sg-course-specs"><div><strong>18</strong><span>Holes of golf</span></div><div><strong>40</strong><span>Two-person teams</span></div><div><strong>01</strong><span>Exceptional course</span></div></div>
          <Link href={registrationHref("team")} className="sg-text-link">Explore golf entry <ArrowUpRight size={18}/></Link>
        </div>
      </section>

      <section id="competition" className="sg-format sg-container" aria-labelledby="competition-heading"><div><p className="sg-kicker">The competition</p><h2 id="competition-heading">The field is curated.<br/><em>The golf is competitive.</em></h2><p>Forty two-person teams. Eighteen holes. Tournament format, handicap requirements, and official competition rules will be announced once finalized.</p><span className="sg-format-status">{tournamentDetailsPending ? "Final competition details to follow" : "Competition details"}</span></div><dl className="sg-format-details">{tournamentDetails.map(detail=><div key={detail.label}><dt>{detail.label}</dt><dd className={detail.value ? "" : "sg-format-pending"}>{detail.value ?? "To be confirmed"}</dd></div>)}</dl></section>

      <section id="summit" className="sg-summit">
        <div className="sg-container">
          <div className="sg-summit-top"><div className="sg-day-marker"><span>02–03</span><p>Thursday & Friday<br/><strong>{eventDetails.summitDate}</strong></p></div><p>San Antonio, Texas<br/><span>Venue to be announced</span></p></div>
          <div className="sg-summit-title"><p className="sg-kicker">Future in Finance Summit</p><h2>The next conversation<br/>is about <em>what’s next.</em></h2><p>From financial fundamentals to new market infrastructure. Two days of finance ideas and connection on February 4 and 5. Keynotes, panels, workshops, marketplace sessions, and reception arrangements are being finalized.</p></div>
          <div className="sg-summit-grid"><div className="sg-summit-image"><Image src="/images/conference.webp" alt="Editorial photograph of a conference audience, illustrating the Summit conversation" fill quality={80} sizes="(min-width: 900px) 45vw, 100vw"/><span>Editorial image · Summit venue to be announced</span></div><div className="sg-summit-program"><p className="sg-kicker">Perspectives that cross boundaries</p>{[["01","Main-stage keynotes & panels"],["02","Practical educational workshops"],["03","Marketplace & professional connections"],["04","An evening reception"]].map(([number,title])=><div key={number}><span>{number}</span><h3>{title}</h3><ArrowUpRight size={20} strokeWidth={1}/></div>)}<p>All golf entrants receive Future in Finance Summit admission. A Basic Summit Pass is also available separately.</p><Link href={registrationHref("summit")} className="sg-text-link">Explore the Basic Summit Pass <ArrowUpRight size={18}/></Link><p className="sg-program-footnote">Basic Summit Pass: {usd(summitPassPrices.oneDay)} for one day (February 4 or 5), or {usd(summitPassPrices.twoDay)} for both days, including main-stage sessions, educational workshops, exhibitor marketplace access, and general networking.</p></div></div>
        </div>
      </section>

      <SummitProgram/>

      <section id="venue" className="sg-venue">
        <div className="sg-container sg-section-head"><div><p className="sg-kicker">A sense of place</p><h2>A setting that<br/><em>changes the conversation.</em></h2></div><p>The landscape. The architecture. The moments between. Discover the private-club character of Briggs Ranch.</p></div>
        <SignatureGallery/>
        <div className="sg-container sg-venue-foot"><span>Briggs Ranch Golf Club / Dormie Network</span><span>Tom Fazio design · Texas Hill Country</span></div>
      </section>

      <section id="included" className="sg-package"><div className="sg-container"><p className="sg-kicker">Golf, Summit & hospitality</p><h2 className="mb-10">Choose your entry.<br/><em>Make it your experience.</em></h2><EventOffers products={["solo","soloHospitality","team"]}/></div></section>

      <section id="charity" className="sg-impact sg-container" aria-labelledby="charity-heading">
        <div>
          <p className="sg-kicker">{publicEventApprovals.charityGuarantee ? "Charitable purse" : "Planned charitable purse"}</p>
          <span className="sg-impact-number">{publicEventApprovals.charityGuarantee ? "$100,000" : "Beyond the score."}</span>
        </div>
        <div>
          <p className="sg-kicker">GLOBAL Invitational</p>
          <h2 id="charity-heading">Golf for <em>charity.</em></h2>
          <p>{publicEventApprovals.charityGuarantee ? "The winning teams will direct the sponsor-funded awards to eligible charities of their choice." : "Charitable impact is central to the Invitational. The charitable program and official award rules will be published when funding and terms are approved."}</p>
          {!publicEventApprovals.charityGuarantee && <small>Subject to confirmed sponsorship funding and approval of the official award rules.</small>}
        </div>
      </section>

      <section className="sg-stay"><div className="sg-stay-image"><Image src="/images/briggs-casita.webp" alt="A Briggs Ranch casita with a shaded terrace beside the course" fill quality={80} sizes="(min-width: 900px) 60vw, 100vw"/></div><div className="sg-stay-copy"><p className="sg-kicker">Stay & hospitality</p><h2>Make room<br/>for <em>the experience.</em></h2><p>Southwestern architecture. Quiet terraces. A private-club setting that extends beyond the course.</p><p>The optional {usd(eventDetails.hospitality.amount)} per golfer hospitality upgrade includes overnight accommodation and dinner. Hospitality availability is tracked separately from the {eventDetails.golferCapacity}-golfer field. Confirm availability, accommodation dates, and allocation through the official registration pathway. Golf entry alone does not include a stay.</p><Link className="sg-text-link" href="/invitation/inquire/general">Ask about your stay <ArrowUpRight size={18}/></Link></div></section>

      <section id="gcn" className="sg-program"><div className="sg-container"><p className="sg-kicker">Global Capital Network</p><h2>A gathering begins it.<br/><em>A network continues it.</em></h2><p className="text-lede mt-8 mb-10 max-w-3xl">{usd(ticketOptions.gcn.amount)} per year. A 12-month professional relationship network with four summits beginning with San Antonio, personalized introductions, curated matchmaking, and ongoing community access. Members receive designated private rooms, closed-door discussions, private networking, and VIP networking experiences. Golf and hospitality are separate.</p><MembershipComparison/><Link className="sg-button sg-button-dark mt-8" href="/capital">Explore GCN membership</Link><p className="sg-small mt-6">Membership does not guarantee investment opportunities, fundraising outcomes, transactions, or capital access. Future summit dates and locations will be announced when confirmed.</p></div></section>

      <section id="media" className="sg-container py-24"><p className="sg-kicker">Media & broadcasting</p><h2>Ideas worth<br/><em>sharing further.</em></h2><p className="text-lede mt-8 max-w-3xl">Finance Street is the planned podcast and interview initiative for the event. We welcome proposals from podcast guests, interview contributors, media partners, and broadcasting collaborators. Guests, outlets, recording arrangements, and distribution will be announced only when confirmed.</p><Link className="sg-text-link mt-6" href="/invitation/inquire/media">Explore media opportunities</Link></section>

      <section id="register" className="sg-registration sg-container"><div><p className="sg-kicker">Your official pathway</p><h2>Find your place.<br/><em>Continue with GLOBAL.</em></h2><p>{registrationWorkflow}</p><p className="mt-6">Enter solo or as a two-person team. All golf entrants receive Summit admission. Hospitality is selected per golfer and depends on separate availability.</p><Link href="/invitation/registration" className="sg-button sg-button-dark mt-8">Compare passes & registration</Link></div><div className="sg-registration-panel"><p className="sg-kicker">A role for your perspective</p><h3>Join the conversation.</h3><div className="mt-6 grid gap-3">{[["Golf entrants","/invitation/inquire/golf"],["Summit attendees","/invitation/inquire/summit"],["Sponsors","/invitation/inquire/sponsor"],["Speakers & moderators","/invitation/inquire/speaker"],["Exhibitors","/invitation/inquire/exhibitor"],["Affiliates & promotional partners","/invitation/inquire/affiliate"],["Media partners & podcast guests","/invitation/inquire/media"]].map(([label,href])=><Link key={href} className="sg-text-link" href={href}>{label}</Link>)}</div></div></section>

      <section id="faq" className="sg-faq sg-container"><div><p className="sg-kicker">Before you join us</p><h2>A few<br/><em>good details.</em></h2><p>Questions about the experience?<br/><a href="mailto:info@mindfultech.services">info@mindfultech.services</a></p></div><div>{eventFaqs.map(([question,answer])=><details key={question}><summary>{question}<Plus size={18} strokeWidth={1.2}/></summary><p>{answer}</p></details>)}</div></section>

      <EventPartnerLogos/>
      <section id="partners" className="sg-partners"><div className="sg-container"><p className="sg-kicker">A shared ambition</p><h2>Be part of<br/><em>what comes together.</em></h2><div className="sg-partner-rows">{[["01","Partner with the San Antonio edition","Explore brand exposure, hospitality activations, program sponsorships, and marketplace participation for San Antonio 2027. Media partnerships are also welcomed. Customized pricing, inventory, placement, and deliverables are discussed privately and confirmed separately.","sponsor","Become a Sponsor"],["02","Bring something exceptional","Apply to provide a service or product for golf, the Summit, or both. Placement and admission are reviewed separately.","vendor","Apply as a Vendor"],["03","Start a conversation","Tickets, travel, accessibility, or an idea worth exploring. Connect with the event team.","general","Ask a Question"]].map(([number,title,body,kind,cta])=><Link key={kind} href={`/invitation/inquire/${kind}`}><span className="sg-partner-number">{number}</span><span><h3>{title}</h3><p>{body}</p></span><span className="sg-partner-action">{cta}<ArrowUpRight size={24} strokeWidth={1.2}/></span></Link>)}</div></div></section>

      <section className="sg-closing"><Image src="/images/briggs-veranda.webp" alt="Evening light on the Briggs Ranch clubhouse veranda" fill quality={80} sizes="100vw"/><div className="sg-closing-shade"/><div className="sg-container"><p className="sg-kicker">The GLOBAL Invitational series</p><h2>San Antonio is<br/><em>only the beginning.</em></h2><p>One network. New perspectives. Further editions planned across U.S. and international destinations.</p><div><Link href="/invitation/inquire/future" className="sg-button">Get Future Event Updates <ArrowUpRight size={18}/></Link><Link href="/invitation" className="sg-text-link">Discover the series <ArrowRight size={18}/></Link></div><small>Future locations and dates will be announced when confirmed.</small></div></section>

      <aside className="sg-booking-bar" aria-label="Participation shortcuts"><Link href="/invitational" className="sg-booking-mark">GLOBAL <em>Invitational</em></Link><p>Teams from {usd(ticketOptions.team.amount)} <span> / Hospitality optional</span></p><div><Link href="/invitation/inquire/sponsor" className="sg-booking-secondary">Explore Sponsorship <ArrowUpRight size={15}/></Link><Link href={registrationHref("team")} className="sg-button">Explore golf entry<ArrowUpRight size={16}/></Link></div></aside>
    </SignatureMotion>
  );
}
