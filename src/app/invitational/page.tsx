import { InvitationalEvent } from "@/components/sections/InvitationalEvent";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "GLOBAL Invitational — San Antonio 2027",
  description: "Meet the hosts, GLOBAL team, Summit speakers, and media joining San Antonio, February 3–5, 2027. Explore golf, the Future in Finance Summit, and registration.",
  path: "/invitational",
  image: "/og/event.jpg",
});

export default function InvitationalPage() {
  return <InvitationalEvent />;
}
