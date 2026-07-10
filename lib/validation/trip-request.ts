import type { TripRequestInput } from "@/lib/types";

interface ValidationResult {
  success: boolean;
  data?: TripRequestInput;
  errors?: Record<string, string>;
}

const allowedPickupValues = new Set(["yes", "no", "not-sure"]);

function cleanText(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function cleanCount(value: unknown): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= 0 && parsed <= 30 ? parsed : -1;
}

export function validateTripRequest(payload: unknown): ValidationResult {
  if (!payload || typeof payload !== "object") {
    return { success: false, errors: { form: "Invalid request body." } };
  }

  const input = payload as Record<string, unknown>;
  const fullName = cleanText(input.fullName, 80);
  const whatsapp = cleanText(input.whatsapp, 40);
  const country = cleanText(input.country, 60);
  const travelDates = cleanText(input.travelDates, 100);
  const message = cleanText(input.message, 1500);
  const website = cleanText(input.website, 200);
  const adults = cleanCount(input.adults);
  const children = cleanCount(input.children);
  const airportPickup = cleanText(input.airportPickup, 20);
  const interests = Array.isArray(input.interests)
    ? input.interests
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim().slice(0, 60))
        .filter(Boolean)
        .slice(0, 12)
    : [];

  const errors: Record<string, string> = {};

  if (website) errors.form = "Request rejected.";
  if (fullName.length < 2) errors.fullName = "Please enter your full name.";
  if (whatsapp.replace(/\D/g, "").length < 7) {
    errors.whatsapp = "Please enter a valid WhatsApp number.";
  }
  if (!country) errors.country = "Please enter your country.";
  if (!travelDates) errors.travelDates = "Please share your expected travel dates.";
  if (adults < 1) errors.adults = "At least one adult is required.";
  if (children < 0) errors.children = "Enter a valid number of children.";
  if (!allowedPickupValues.has(airportPickup)) {
    errors.airportPickup = "Please select an airport pickup option.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      fullName,
      whatsapp,
      country,
      travelDates,
      adults,
      children,
      interests,
      airportPickup: airportPickup as TripRequestInput["airportPickup"],
      message,
    },
  };
}
