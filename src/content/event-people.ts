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
  statement?: string;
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
export const eventPeople: EventPerson[] = [
  {
    id: "elijah-smith",
    group: "hosts",
    name: "Elijah Smith",
    title: "Co-Founder & CEO",
    organization: "GLOBAL",
    role: "Host",
    introduction: "Elijah Smith is an entrepreneur and engineer dedicated to advancing economic opportunity across the Global South through emerging technologies and greater access to capital.",
    biography: [
      "His background in community building and international business informs his approach to developing AI and blockchain solutions for real-world economic challenges. As the founder and CEO of Mindful Tech, Elijah has worked on initiatives ranging from AI-powered financial applications to blockchain protocols for tokenizing real-world assets, including real estate and carbon credits.",
      "Living in Costa Rica for two years and traveling across 14 countries gave Elijah firsthand insight into the complexities of global financial systems. He witnessed how fragmented infrastructure and financial barriers made it difficult to secure capital, transfer funds across borders, and acquire real estate and other assets internationally. These experiences inspired his commitment to building more efficient, transparent, and accessible financial infrastructure.",
      "Elijah also serves as an Ambassador for Innovation Smart District in Costa Rica, connecting entrepreneurs, businesses, universities, and institutions to foster innovation and collaboration throughout Latin America.",
      "Through GLOBAL, Elijah brings together leaders in traditional finance, decentralized finance, emerging technology, and international development to expand economic participation and strengthen cross-border collaboration.",
      "He believes that education surrounding the evolution of the global financial system, meaningful relationships with forward-thinking investors, and access to modern financial infrastructure are essential to unlocking the next generation of wealth creation.",
    ],
    statement: "His work is grounded in the belief that geography should never determine an individual’s access to resources, opportunity, or economic advancement.",
    headshot: { src: "/images/people/elijah-smith.jpeg", alt: "Professional portrait of Elijah Smith, Co-Founder and CEO of GLOBAL", position: "center center" },
    participationConfirmed: true,
    publicationApproved: true,
  },
  {
    id: "sarah-spalding",
    group: "hosts",
    name: "Sarah Spalding",
    title: "Capital Network Liaison",
    organization: "GLOBAL",
    role: "GLOBAL team",
    introduction: "Sarah Spalding connects GLOBAL’s sponsors, speakers, and partners with opportunities across Latin America. She helps them identify where their expertise aligns with the priorities of local entrepreneurs and institutions.",
    biography: [
      "Of Panamanian-British heritage, Sarah works in English, Spanish, and French. She has interpreted for the United Nations Development Programme (UNDP), the United Nations Environment Programme (UNEP), the Inter-American Development Bank, and the Government of Panama.",
      "As Stakeholder Engagement Officer at Ponterra, Sarah helped expand a Verra-certified reforestation and carbon credit program in Panama to 1,000 hectares, a step toward its 10,000-hectare goal.",
      "Educated at Bryn Mawr College, the Sorbonne, and CIDOB in Barcelona, Sarah is also a N.E.W.S. Certified Organizational Coach.",
    ],
    headshot: { src: "/images/people/sarah-spalding.png", alt: "Professional portrait of Sarah Spalding, Capital Network Liaison at GLOBAL", position: "center top" },
    participationConfirmed: true,
    publicationApproved: true,
  },
];
export const eventPartners: EventPartner[] = [];

export const personGroups = [
  { id: "hosts", title: "Hosts & GLOBAL team", label: "Your welcome to GLOBAL", description: "Meet the people bringing the GLOBAL community together in San Antonio.", pending: "Host and team introductions to follow" },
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
