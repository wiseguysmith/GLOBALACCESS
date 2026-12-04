import { buildMetadata } from "@/lib/seo";
import { TicketingPreview } from "./staging/TicketingPreview";

export const metadata = buildMetadata({
  title: "San Antonio 2027 Passes and Golf Entry",
  description: "Explore Summit passes, Global Capital Network membership, and golf entry for the GLOBAL Invitational.",
  path: "/invitation/registration",
});

export default function RegistrationPage() {
  return <TicketingPreview publicPreview />;
}
