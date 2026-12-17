import { NextResponse } from "next/server";
export async function POST() { return NextResponse.json({ error: "Applications are managed by Friendly Sky. Visit /invitation/registration for current pathways." }, { status: 503 }); }
