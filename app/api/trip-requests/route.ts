import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/server/rate-limit";
import { createTripRequest } from "@/lib/server/trip-request.service";
import { validateTripRequest } from "@/lib/validation/trip-request";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientKey = forwardedFor?.split(",")[0]?.trim() || "local";
  const rateLimit = checkRateLimit(clientKey);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { ok: false, message: "Too many requests. Please try again shortly." },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfter) },
      },
    );
  }

  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "The request body must be valid JSON." },
      { status: 400 },
    );
  }

  const validation = validateTripRequest(payload);

  if (!validation.success || !validation.data) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted details.",
        errors: validation.errors,
      },
      { status: 422 },
    );
  }

  const tripRequest = await createTripRequest(validation.data);

  return NextResponse.json(
    {
      ok: true,
      requestId: tripRequest.id,
      message:
        "Thank you. We received your trip details and will contact you on WhatsApp with a suggested route.",
    },
    { status: 201 },
  );
}
