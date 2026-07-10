export function PlanningIntroSection() {
  return (
    <section className="px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="rounded-[1.75rem] bg-[#143f34] p-8 text-[#fbf4e6] shadow-[0_28px_80px_rgba(20,63,52,0.18)] sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#d6a84f]">
            Local planning support
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Planning Georgia from the Gulf should feel simple
          </h2>
        </div>
        <div className="relative overflow-hidden rounded-[1.75rem] border border-[#d6a84f]/28 bg-white p-8 shadow-[0_24px_80px_rgba(33,25,19,0.08)] sm:p-12">
          <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-[#dbe6dc]" />
          <span className="absolute right-8 top-6 text-7xl font-serif text-[#d6a84f]/45">
            &quot;
          </span>
          <p className="relative text-xl leading-9 text-[#4f3b2d]">
            Choosing the right places, finding a trusted driver, planning
            family-friendly routes, understanding food options, and managing
            transfers can take time. Salam Georgia Tours helps you plan the trip
            with local support before you arrive.
          </p>
        </div>
      </div>
    </section>
  );
}
