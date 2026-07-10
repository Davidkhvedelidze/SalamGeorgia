import { TripPlannerForm } from "@/components/salam-georgia/TripPlannerForm";
import { whatsappHref } from "@/data/salamGeorgiaHomepage";

export function TripPlannerSection() {
  return (
    <section
      className="bg-[#143f34] px-5 py-20 text-[#fbf4e6] sm:px-8 lg:px-12"
      id="trip-planner"
    >
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
        <div className="sticky top-8 rounded-[1.75rem] border border-[#d6a84f]/25 bg-[#fbf4e6]/8 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.18)] backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#d6a84f]">
            WhatsApp first
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#fff7e8]">
            Send your dates and receive a suggested private route.
          </h2>
          <p className="mt-5 text-base leading-8 text-[#dbe6dc]">
            Use the form for a custom request, or start with a direct WhatsApp
            message if you already know your dates.
          </p>
          <a
            className="mt-7 inline-flex rounded-full bg-[#d6a84f] px-6 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#211913] transition hover:bg-[#e5bd66]"
            href={whatsappHref}
          >
            WhatsApp +995XXXXXXXXX
          </a>
        </div>
        <TripPlannerForm />
      </div>
    </section>
  );
}
