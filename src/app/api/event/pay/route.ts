import { reply } from "@/lib/registration/request";
export async function POST() { return reply({ error: "Website checkout has been retired. Use the official Friendly Sky registration pathway." }, 503); }
