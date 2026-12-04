import { notFound } from "next/navigation";
import { TicketingPreview } from "./TicketingPreview";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Ticketing staging preview | GLOBAL",
  robots: { index: false, follow: false },
};

export default function TicketingStagingPage() {
  if (process.env.NODE_ENV !== "development" || process.env.EVENT_TICKETING_PREVIEW !== "true") notFound();
  return <TicketingPreview />;
}
