"use client";

import { useState } from "react";
import { buildWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/whatsapp";
import { interests as interestedOptions } from "@/data/salamGeorgia";

const inputClass =
  "rounded-2xl border border-[#d6a84f]/28 bg-white px-4 py-3 text-[#211913] outline-none transition placeholder:text-[#8b7868] focus:border-[#d6a84f] focus:ring-4 focus:ring-[#d6a84f]/18";

export function TripPlannerForm() {
  const [submitted, setSubmitted] = useState(false);
  const waHref = buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE);

  function handleAction(fd: FormData) {
    const name = (fd.get("fullName") as string) || "";
    const whatsapp = (fd.get("whatsapp") as string) || "";
    const country = (fd.get("country") as string) || "";
    const dates = (fd.get("travelDates") as string) || "";
    const travelers = (fd.get("travelers") as string) || "";
    const adults = (fd.get("adults") as string) || "";
    const children = (fd.get("children") as string) || "";
    const interests = fd.getAll("interestedIn") as string[];
    const pickup = (fd.get("airportPickup") as string) || "";
    const message = (fd.get("message") as string) || "";

    const lines: string[] = [
      "Hello Salam Georgia Tours, I want to plan a private Georgia trip.",
      "",
      name ? `Name: ${name}` : "",
      whatsapp ? `WhatsApp: ${whatsapp}` : "",
      country ? `Country: ${country}` : "",
      dates ? `Travel dates: ${dates}` : "",
      travelers ? `Number of travelers: ${travelers}` : "",
      adults ? `Adults: ${adults}` : "",
      children ? `Children: ${children}` : "",
      interests.length > 0 ? `Interested in: ${interests.join(", ")}` : "",
      pickup ? `Airport pickup: ${pickup}` : "",
      message ? `Message: ${message}` : "",
    ].filter(Boolean);

    window.open(
      buildWhatsAppLink(lines.join("\n")),
      "_blank",
      "noopener,noreferrer",
    );
    setSubmitted(true);
  }

  return (
    <form
      action={handleAction}
      className="grid gap-4 rounded-[1.75rem] border border-[#d6a84f]/35 bg-[#fbf4e6] p-5 text-[#211913] shadow-[0_28px_90px_rgba(0,0,0,0.22)] sm:grid-cols-2 sm:p-8"
    >
      <div className="sm:col-span-2">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9f4f32]">
          Trip planner
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#211913] sm:text-4xl">
          Tell us about your Georgia trip
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#5b4a3e]">
          Share a few details and we will contact you on WhatsApp with a
          suggested route.
        </p>
      </div>

      <label className="grid gap-2 text-sm font-medium text-[#3d3129]">
        Full name
        <input className={inputClass} name="fullName" required type="text" />
      </label>

      <label className="grid gap-2 text-sm font-medium text-[#3d3129]">
        WhatsApp number
        <input
          className={inputClass}
          name="whatsapp"
          placeholder="+966..."
          required
          type="tel"
        />
      </label>

      <label className="grid gap-2 text-sm font-medium text-[#3d3129]">
        Country
        <select className={inputClass} name="country" required>
          <option value="">Select country</option>
          <option>Saudi Arabia</option>
          <option>UAE</option>
          <option>Qatar</option>
          <option>Kuwait</option>
          <option>Bahrain</option>
          <option>Oman</option>
          <option>Other</option>
        </select>
      </label>

      <label className="grid gap-2 text-sm font-medium text-[#3d3129]">
        Travel dates
        <input
          className={inputClass}
          name="travelDates"
          placeholder="Example: 12–18 August"
          type="text"
        />
      </label>

      <label className="grid gap-2 text-sm font-medium text-[#3d3129]">
        Number of travelers
        <input className={inputClass} min="1" name="travelers" type="number" />
      </label>

      <div className="grid grid-cols-2 gap-4">
        <label className="grid gap-2 text-sm font-medium text-[#3d3129]">
          Adults
          <input className={inputClass} min="1" name="adults" type="number" />
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#3d3129]">
          Children
          <input className={inputClass} min="0" name="children" type="number" />
        </label>
      </div>

      <fieldset className="rounded-2xl border border-[#d6a84f]/28 bg-white/72 p-4 sm:col-span-2">
        <legend className="px-1 text-sm font-medium text-[#3d3129]">
          Interested in
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {interestedOptions.map((option) => (
            <label
              className="cursor-pointer rounded-full border border-[#d6a84f]/30 bg-[#fbf4e6] px-4 py-2 text-sm font-medium text-[#3d3129] transition hover:border-[#143f34]/45 has-checked:border-[#143f34] has-checked:bg-[#143f34] has-checked:text-[#fbf4e6]"
              key={option}
            >
              <input
                className="sr-only"
                name="interestedIn"
                type="checkbox"
                value={option}
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="rounded-2xl border border-[#d6a84f]/28 bg-white/72 p-4 sm:col-span-2">
        <legend className="px-1 text-sm font-medium text-[#3d3129]">
          Need airport pickup?
        </legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {["Yes", "No", "Not sure yet"].map((option) => (
            <label
              className="cursor-pointer rounded-full border border-[#d6a84f]/30 bg-[#fbf4e6] px-4 py-2 text-sm font-medium text-[#3d3129] transition hover:border-[#143f34]/45 has-checked:border-[#143f34] has-checked:bg-[#143f34] has-checked:text-[#fbf4e6]"
              key={option}
            >
              <input
                className="sr-only"
                name="airportPickup"
                type="radio"
                value={option}
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="grid gap-2 text-sm font-medium text-[#3d3129] sm:col-span-2">
        Message
        <textarea
          className={`${inputClass} min-h-32`}
          name="message"
          placeholder="Tell us your preferred places, hotel area, or travel pace."
        />
      </label>

      <div className="flex flex-col gap-3 rounded-2xl bg-[#143f34] p-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          className="rounded-full bg-[#d6a84f] px-6 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#211913] shadow-lg shadow-black/15 transition hover:bg-[#e5bd66] focus-visible:ring-2 focus-visible:ring-[#d6a84f] focus-visible:ring-offset-2"
          type="submit"
        >
          Plan My Trip
        </button>
        <a
          className="rounded-full border border-[#fbf4e6]/28 px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.16em] text-[#fbf4e6] transition hover:bg-[#fbf4e6]/10 focus-visible:ring-2 focus-visible:ring-[#fbf4e6] focus-visible:ring-offset-2"
          href={waHref}
          rel="noopener noreferrer"
          target="_blank"
        >
          Chat on WhatsApp
        </a>
      </div>

      {submitted && (
        <p
          aria-live="polite"
          className="rounded-2xl bg-[#143f34]/10 px-4 py-4 text-sm font-medium text-[#143f34] sm:col-span-2"
          role="status"
        >
          Thank you. We will contact you on WhatsApp with a suggested route.
        </p>
      )}
    </form>
  );
}
