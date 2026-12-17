import { ObjectivesSection, InternationalPresenceSection, StrategicPartnershipSection } from "@/components/sections/home/InstitutionalSections";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import {
  ConnectSection,
  EcosystemSection,
  SanAntonioInquirySection,
} from "@/components/sections/home/HomeSections";

export const metadata = {
  ...buildMetadata({
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    path: "/",
  }),
  title: { absolute: `${siteConfig.name} — ${siteConfig.tagline}` },
};

export default function HomePage() {
  return (
    <>
      <PageHero
        size="full"
        eyebrow="Global Access Ecosystem"
        image={{
          src: "/images/hero-horizon.webp",
          alt: "Mountain peaks rising above a sea of clouds at dusk",
        }}
        imagePosition="center 60%"
        title={
          <>
            Bridging Worlds.
            <br />
            <span className="serif-accent text-gold">Expanding Access.</span>
          </>
        }
        lede={
          <p>{siteConfig.description}</p>
        }
        actions={
          <>
            <ButtonLink href="#san-antonio-2027" size="lg">
              Explore San Antonio 2027
            </ButtonLink>
            <ButtonLink href="/ecosystem" variant="outline-dark" size="lg">
              Explore Our Ecosystem
            </ButtonLink>
          </>
        }
      />
      <SanAntonioInquirySection />
      <ObjectivesSection />
      <EcosystemSection />
      <InternationalPresenceSection />
      <StrategicPartnershipSection />
      <ConnectSection />
    </>
  );
}
