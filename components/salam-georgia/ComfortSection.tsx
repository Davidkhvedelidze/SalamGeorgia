import { comfortFeatures } from "@/data/salamGeorgia";

export function ComfortSection() {
  return (
    <section className="px-5 py-20 sm:px-8 lg:px-12" id="comfort">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#2c2118] text-[#fffaf0]">
        <div className="grid gap-8 p-8 sm:p-12 lg:grid-cols-[0.82fr_1.18fr] lg:p-14">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#d5ab64]">
              Comfort planning
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl">
              Comfort-focused travel for Gulf families
            </h2>
            <p className="mt-5 text-base leading-8 text-[#ead6b4]">
              We help you avoid rushed group tours and shape a private Georgia
              route around your pace, hotel area, family needs, and food
              preferences.
            </p>
            <a
              className="mt-8 inline-flex rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2c2118]"
              href="#plan-trip"
            >
              Plan a comfortable trip
            </a>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {comfortFeatures.map((feat) => (
              <div
                className="rounded-3xl border border-white/10 bg-white/6 p-5"
                key={feat.title}
              >
                <p className="text-sm font-semibold text-[#fffaf0]">
                  {feat.title}
                </p>
                <p className="mt-1.5 text-sm leading-6 text-[#c5d8cc]">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
