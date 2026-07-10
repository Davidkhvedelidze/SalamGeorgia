import { whatsappHref } from "@/data/salamGeorgiaHomepage";

export function FinalCtaSection() {
  return (
    <section className="px-5 pb-24 pt-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#143f34] p-8 text-center text-[#fbf4e6] shadow-[0_30px_90px_rgba(20,63,52,0.22)] sm:p-14">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#d6a84f]">
          Salam Georgia Tours
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Ready to plan your private Georgia trip?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#dbe6dc]">
          Send your dates, family size, and travel style. We will help you
          create a comfortable Georgia route with local support.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            className="rounded-full bg-[#d6a84f] px-7 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#211913]"
            href="#trip-planner"
          >
            Plan My Trip
          </a>
          <a
            className="rounded-full border border-[#fbf4e6]/35 px-7 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#fbf4e6]"
            href={whatsappHref}
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
