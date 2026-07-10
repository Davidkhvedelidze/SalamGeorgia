export const WHATSAPP_NUMBER = "995XXXXXXXXX"; // replace with real number, no "+" or spaces

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Salam Georgia Tours, I want to plan a private Georgia trip.";

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
