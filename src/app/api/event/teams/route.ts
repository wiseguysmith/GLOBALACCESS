import { reply } from "@/lib/registration/request";
export const runtime = "nodejs";

// Friendly Sky owns applications, qualification, and ticketing.
export async function POST() {
  return reply({ error: "Golf applications and registration are managed by Friendly Sky. Visit /invitation/registration for the official pathways." }, 503);
}
