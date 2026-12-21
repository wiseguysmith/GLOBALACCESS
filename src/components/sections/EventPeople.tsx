import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { davisSpeakerFeature, personGroups, partnerGroups, publishedPeople, publishedPartners, publicWebsite, type EventPerson } from "@/content/event-people";

function PersonCard({ person }: { person: EventPerson }) {
  const website = publicWebsite(person.website);
  return <article className="sg-person-card" id={person.id}>
    <div className="sg-person-photo">
      {person.headshot ? <Image src={person.headshot.src} alt={person.headshot.alt} fill quality={80} unoptimized={person.headshot.unoptimized} sizes="(min-width: 1200px) 544px, (min-width: 701px) 45vw, 100vw" style={{ objectPosition: person.headshot.position ?? "center 30%" }} /> : <span className="sg-person-initials" aria-hidden="true">{person.name.split(/\s+/).slice(0, 2).map(part => part[0]).join("")}</span>}
      <span className="sg-person-role">{person.role}</span>
    </div>
    <div className="sg-person-copy"><h4>{person.name}</h4><p className="sg-person-title">{person.title}{person.organization ? ` | ${person.organization}` : ""}</p>{person.introduction && <p>{person.introduction}</p>}
      {person.session && <p className="sg-person-session">{person.session}</p>}
      {(person.biography.length > 0 || person.statement) && <details className="sg-person-bio"><summary>Read full biography <Plus size={18} aria-hidden="true" /></summary><div>{person.biography.map((paragraph, index) => <p key={index}>{paragraph}</p>)}{person.statement && <p className="sg-person-statement"><strong>{person.statement}</strong></p>}</div></details>}
      {person.sharedFeature && person.biography.length === 0 && <p className="sg-bio-pending">Individual biography coming soon.</p>}
      {website && <a className="sg-person-profile" href={website}>Professional profile</a>}
    </div>
  </article>;
}

export function EventPeople() {
  const people = publishedPeople();
  return <section id="people" className="sg-people" aria-labelledby="event-people-heading"><div className="sg-container">
    <div className="sg-people-heading"><div><p className="sg-kicker">San Antonio 2027 · Meet the people</p><h2 id="event-people-heading">The people behind<br/><em>the conversation.</em></h2></div><div><p>Meet the hosts, GLOBAL team, Summit speakers, and media joining the San Antonio edition. Explore each profile below; more participants will be announced as confirmed.</p><Link className="sg-text-link" href="/invitation/inquire/speaker">Explore speaking opportunities</Link></div></div>
    <nav className="sg-people-directory" aria-label="Meet the event participants">{personGroups.map(group => <a key={group.id} href={`#people-${group.id}`}><span>{group.title}</span><p>{people.filter(person => person.group === group.id).map(person => person.name).join(" · ") || group.pending}</p><span className="sg-directory-action">Meet {group.id === "media" ? "the media" : group.id === "speakers" ? "the speakers" : "the hosts & team"} <span aria-hidden="true">↓</span></span></a>)}</nav>
    <div className={`sg-people-groups${people.length ? " sg-people-populated" : ""}`}>{personGroups.map(group => {
      const members = people.filter(person => person.group === group.id);
      const featured = members.filter(person => person.sharedFeature === "davis");
      const individuals = members.filter(person => person.sharedFeature !== "davis");
      return <div className="sg-people-group" key={group.id} id={`people-${group.id}`}><header><p className="sg-kicker">{group.label}</p><h3>{group.title}</h3><p>{group.description}</p></header>
        {members.length > 0 ? <>{featured.length > 0 && <div className="sg-speaker-duo" id="maya-and-durand"><div className="sg-duo-introduction"><p className="sg-kicker">Featured speakers</p><h4>{davisSpeakerFeature.title}</h4><p>{davisSpeakerFeature.introduction}</p></div><div className="sg-duo-grid">{featured.map(person => <PersonCard person={person} key={person.id} />)}</div></div>}{individuals.length > 0 && <div className="sg-person-grid">{individuals.map(person => <PersonCard person={person} key={person.id} />)}</div>}</> : <div className="sg-person-announcement"><div className="sg-portrait-reserve" aria-hidden="true"><span className="sg-portrait-ring"/><span className="sg-portrait-monogram">GLOBAL<br/><em>Invitational</em></span></div><div><span className="sg-announcement-label">Lineup announcements</span><p>{group.pending}</p></div></div>}
      </div>;
    })}</div>
    <div className="sg-people-foot"><p>Names, portraits, and biographies will be added as participation is confirmed and approved for announcement.</p><Link className="sg-text-link" href="/invitation/inquire/media">Connect about Finance Street & media</Link></div>
  </div></section>;
}

export function EventPartnerLogos() {
  const partners = publishedPartners();
  return <section id="event-partners" className="sg-event-partners" aria-labelledby="event-partners-heading"><div className="sg-container">
    <div className="sg-people-heading"><div><p className="sg-kicker">Organizations behind the experience</p><h2 id="event-partners-heading">Shared purpose.<br/><em>Distinct contributions.</em></h2></div><p>Discover the organizations supporting the San Antonio edition. Sponsors, exhibitors, and media partners will be identified separately as their participation is confirmed.</p></div>
    {partners.length === 0 ? <div className="sg-logo-announcement"><p className="sg-announcement-label">Partner announcements to follow</p><h3>Good company.<br/><em>Worth introducing.</em></h3><div className="sg-partner-categories">{partnerGroups.map(group => <span key={group.id}>{group.title}</span>)}</div><p>Confirmed organizations and their approved logos will appear here.</p></div> : <div className="sg-logo-groups">{partnerGroups.map(group => {
      const members = partners.filter(partner => partner.group === group.id);
      if (!members.length) return null;
      return <div key={group.id}><h3>{group.title}</h3><div className="sg-logo-grid">{members.map(partner => {
        const website = publicWebsite(partner.website);
        const content = <>{partner.logo ? <Image src={partner.logo.src} alt={partner.logo.alt} width={300} height={130} sizes="(min-width: 900px) 22vw, 45vw" /> : <span className="sg-partner-wordmark">{partner.name}</span>}<span className="sg-partner-name">{partner.name}</span>{partner.description && <span className="sg-partner-description">{partner.description}</span>}</>;
        return <article className="sg-logo-card" key={partner.id}>{website ? <a href={website} aria-label={`Visit ${partner.name}`}>{content}</a> : <div>{content}</div>}</article>;
      })}</div></div>;
    })}</div>}
    <div className="sg-people-foot"><p>Interested in supporting the event? Partnership scope and participation are discussed individually.</p><Link className="sg-text-link" href="/invitation/inquire/sponsor">Explore sponsorship opportunities</Link></div>
  </div></section>;
}
