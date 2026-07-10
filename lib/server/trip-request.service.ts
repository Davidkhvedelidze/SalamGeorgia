import type { TripRequestInput, TripRequestRecord } from "@/lib/types";

export async function createTripRequest(
  input: TripRequestInput,
): Promise<TripRequestRecord> {
  const record: TripRequestRecord = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "new",
  };

  // MVP persistence boundary. Replace this with PostgreSQL, Sanity, Supabase,
  // a CRM, or an email provider without changing the API contract.
  console.info("[trip-request]", JSON.stringify(record));

  return record;
}
