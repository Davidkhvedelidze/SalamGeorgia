import { WhatsAppButton } from "@/components/salam-georgia/ui/WhatsAppButton";

export function FinalCTA() {
  return (
    <section className="px-5 pb-24 pt-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#315642] px-8 py-14 text-center text-[#fffaf0] shadow-[0_30px_90px_rgba(49,86,66,0.22)] sm:px-14">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#d5ab64]">
          Salam Georgia Tours
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Ready to plan your private Georgia trip?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#ead6b4]">
          Send your dates, family size, and travel style. We will help you
          create a comfortable Georgia route with local support.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            className="w-full rounded-full bg-[#fffaf0] px-7 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#315642] transition hover:bg-white sm:w-auto"
            href="#plan-trip"
          >
            Plan My Trip
          </a>
          <WhatsAppButton
            className="w-full rounded-full border border-[#fffaf0]/40 px-7 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#fffaf0] transition hover:border-[#fffaf0]/70 hover:bg-white/10 sm:w-auto"
          />
        </div>
      </div>
    </section>
  );
}
