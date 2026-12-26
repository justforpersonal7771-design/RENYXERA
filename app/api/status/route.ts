import { NextResponse } from "next/server";
import { isSwitchedOff } from "@/lib/server/switches";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Read by the social and Telegram posting scripts before they post (admin console: "Social posting" switch). */
export async function GET() {
  return NextResponse.json({ socialPaused: await isSwitchedOff("social") }, { headers: { "Cache-Control": "no-store" } });
}
