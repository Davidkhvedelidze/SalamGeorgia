import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({
    ok: true,
    service: "salam-georgia-tours",
    timestamp: new Date().toISOString(),
  });
}
