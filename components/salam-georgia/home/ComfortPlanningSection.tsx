import { comfortItems } from "@/data/salamGeorgiaHomepage";

export function ComfortPlanningSection() {
  return (
    <section className="px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-[2rem] bg-[#211913] p-6 text-[#fbf4e6] shadow-[0_30px_100px_rgba(33,25,19,0.18)] sm:p-10 lg:grid-cols-[0.78fr_1.22fr] lg:p-14">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#d6a84f]">
            Comfort planning
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Comfort-focused travel for Gulf families
          </h2>
          <p className="mt-5 text-base leading-8 text-[#dbe6dc]">
            We help you avoid rushed group tours and shape a private Georgia
            route around your pace, hotel area, family needs, and preferred food
            stops.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {comfortItems.map((item) => (
            <div
              className="rounded-2xl border border-[#fbf4e6]/12 bg-[#fbf4e6]/8 px-5 py-4 text-sm font-medium text-[#fbf4e6]"
              key={item}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
