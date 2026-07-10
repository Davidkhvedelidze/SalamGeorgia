"use client";

import { FormEvent, useState } from "react";
import { buildWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/whatsapp";
import { interests as interestedOptions } from "@/data/salamGeorgia";

interface ApiResponse {
  ok: boolean;
  message: string;
  requestId?: string;
  errors?: Record<string, string>;
}

const inputClass =
  "rounded-2xl border border-[#d6a84f]/28 bg-white px-4 py-3 text-[#211913] outline-none transition placeholder:text-[#8b7868] focus:border-[#d6a84f] focus:ring-4 focus:ring-[#d6a84f]/18";

export function TripPlannerForm() {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const waHref = buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setResponse(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      fullName: formData.get("fullName"),
      whatsapp: formData.get("whatsapp"),
      country: formData.get("country"),
      travelDates: formData.get("travelDates"),
      adults: Number(formData.get("adults")),
      children: Number(formData.get("children")),
      interests: formData.getAll("interestedIn"),
      airportPickup: formData.get("airportPickup"),
      message: formData.get("message"),
      website: formData.get("website"),
    };

    try {
      const request = await fetch("/api/trip-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await request.json()) as ApiResponse;
      setResponse(result);
      if (request.ok) form.reset();
    } catch {
      setResponse({
        ok: false,
        message: "We could not send your request. Please use WhatsApp instead.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      className="grid gap-4 rounded-[1.75rem] border border-[#d6a84f]/35 bg-[#fbf4e6] p-5 text-[#211913] shadow-[0_28px_90px_rgba(0,0,0,0.22)] sm:grid-cols-2 sm:p-8"
      noValidate
      onSubmit={handleSubmit}
    >
      <input
        aria-hidden="true"
        autoComplete="off"
        className="absolute -left-[9999px]"
        name="website"
        tabIndex={-1}
        type="text"
      />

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
        <input
          autoComplete="name"
          className={inputClass}
          name="fullName"
          required
          type="text"
        />
        <FieldError errors={response?.errors} name="fullName" />
      </label>

      <label className="grid gap-2 text-sm font-medium text-[#3d3129]">
        WhatsApp number
        <input
          autoComplete="tel"
          className={inputClass}
          name="whatsapp"
          placeholder="+966..."
          required
          type="tel"
        />
        <FieldError errors={response?.errors} name="whatsapp" />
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
        <FieldError errors={response?.errors} name="country" />
      </label>

      <label className="grid gap-2 text-sm font-medium text-[#3d3129]">
        Travel dates
        <input
          className={inputClass}
          name="travelDates"
          placeholder="Example: 12–18 August"
          required
          type="text"
        />
        <FieldError errors={response?.errors} name="travelDates" />
      </label>

      <label className="grid gap-2 text-sm font-medium text-[#3d3129]">
        Adults
        <input
          className={inputClass}
          defaultValue="2"
          max="30"
          min="1"
          name="adults"
          required
          type="number"
        />
        <FieldError errors={response?.errors} name="adults" />
      </label>

      <label className="grid gap-2 text-sm font-medium text-[#3d3129]">
        Children
        <input
          className={inputClass}
          defaultValue="0"
          max="30"
          min="0"
          name="children"
          required
          type="number"
        />
        <FieldError errors={response?.errors} name="children" />
      </label>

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
          {[
            ["yes", "Yes"],
            ["no", "No"],
            ["not-sure", "Not sure yet"],
          ].map(([value, label]) => (
            <label
              className="cursor-pointer rounded-full border border-[#d6a84f]/30 bg-[#fbf4e6] px-4 py-2 text-sm font-medium text-[#3d3129] transition hover:border-[#143f34]/45 has-checked:border-[#143f34] has-checked:bg-[#143f34] has-checked:text-[#fbf4e6]"
              key={value}
            >
              <input
                className="sr-only"
                defaultChecked={value === "not-sure"}
                name="airportPickup"
                type="radio"
                value={value}
              />
              {label}
            </label>
          ))}
        </div>
        <FieldError errors={response?.errors} name="airportPickup" />
      </fieldset>

      <label className="grid gap-2 text-sm font-medium text-[#3d3129] sm:col-span-2">
        Message
        <textarea
          className={`${inputClass} min-h-32`}
          maxLength={1500}
          name="message"
          placeholder="Tell us your preferred places, hotel area, or travel pace."
        />
      </label>

      {response ? (
        <div
          aria-live="polite"
          className={`rounded-2xl px-4 py-4 text-sm font-medium sm:col-span-2 ${
            response.ok
              ? "bg-[#143f34]/10 text-[#143f34]"
              : "bg-[#9f4f32]/10 text-[#8b3f2d]"
          }`}
          role="status"
        >
          <p>{response.message}</p>
          {response.requestId ? (
            <p className="mt-1 text-xs opacity-70">
              Request reference: {response.requestId.slice(0, 8).toUpperCase()}
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-col gap-3 rounded-2xl bg-[#143f34] p-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          className="rounded-full bg-[#d6a84f] px-6 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#211913] shadow-lg shadow-black/15 transition hover:bg-[#e5bd66] focus-visible:ring-2 focus-visible:ring-[#d6a84f] focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60"
          disabled={loading}
          type="submit"
        >
          {loading ? "Sending..." : "Request My Route"}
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
    </form>
  );
}

function FieldError({
  name,
  errors,
}: {
  name: string;
  errors?: Record<string, string>;
}) {
  const error = errors?.[name];
  return error ? (
    <span className="text-xs font-normal text-[#9f4f32]">{error}</span>
  ) : null;
}
