export type PersonGroup = "hosts" | "speakers" | "media";
export interface EventPerson {
  id: string;
  group: PersonGroup;
  name: string;
  title: string;
  organization?: string;
  role: string;
  introduction: string;
  biography: string[];
  headshot?: { src: string; alt: string; position?: string };
  session?: string;
  website?: string;
  participationConfirmed: boolean;
  publicationApproved: boolean;
}
export type PartnerGroup = "sponsor" | "exhibitor" | "media";
export interface EventPartner {
  id: string;
  group: PartnerGroup;
  name: string;
  description?: string;
  logo?: { src: string; alt: string };
  website?: string;
  partnershipConfirmed: boolean;
  publicationApproved: boolean;
}

// Add approved public records here when names, roles, assets, and copy are ready.
// Keep private drafts and unapproved personal information outside the public repository.
export const eventPeople: EventPerson[] = [];
export const eventPartners: EventPartner[] = [];

export const personGroups = [
  { id: "hosts", title: "Meet your hosts", label: "Your welcome to GLOBAL", description: "The people bringing the gathering together. Host introductions will be shared here when confirmed.", pending: "Host introductions to follow" },
  { id: "speakers", title: "Summit speakers", label: "Ideas & perspectives", description: "The voices joining the Future in Finance Summit. Speaker profiles and session details will be announced as confirmed.", pending: "Speaker announcements to follow" },
  { id: "media", title: "Finance Street & media", label: "Conversations that travel", description: "Podcast guests, interview contributors, and media voices. Participation and recording details will be announced when confirmed.", pending: "Media lineup to follow" },
] as const;
export const partnerGroups = [
  { id: "sponsor", title: "Event sponsors" },
  { id: "exhibitor", title: "Marketplace exhibitors" },
  { id: "media", title: "Media partners" },
] as const;

export function publishedPeople(people: readonly EventPerson[] = eventPeople) {
  return people.filter(person => person.participationConfirmed && person.publicationApproved);
}
export function publishedPartners(partners: readonly EventPartner[] = eventPartners) {
  return partners.filter(partner => partner.partnershipConfirmed && partner.publicationApproved);
}
export function publicWebsite(value?: string): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.toString() : null;
  } catch { return null; }
}
