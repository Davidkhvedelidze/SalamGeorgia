export function EditorialIntro() {
  return (
    <section className="px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col justify-between gap-8 rounded-4xl bg-[#315642] p-8 text-[#fffaf0] sm:p-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#d5ab64]">
              Local planning support
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl">
              Planning Georgia from the Gulf should feel simple
            </h2>
          </div>
          <p className="text-base leading-8 text-[#c5d8cc]">
            Tell us your dates and travel style — we will help shape the route
            around your family.
          </p>
        </div>

        <div className="relative rounded-4xl border border-[#d8c39d] bg-[#fffaf0] p-8 shadow-[0_24px_80px_rgba(53,38,24,0.07)] sm:p-12">
          <span
            aria-hidden
            className="absolute right-8 top-4 font-serif text-8xl leading-none text-[#d5ab64]/28"
          >
            &ldquo;
          </span>
          <div className="relative grid gap-5">
            <p className="text-xl leading-9 text-[#5a4632]">
              Choosing the right places, finding a trusted driver, planning
              family-friendly routes, understanding food options, and managing
              transfers can take time.
            </p>
            <p className="text-xl leading-9 text-[#5a4632]">
              Salam Georgia Tours helps you plan the trip with local support
              before you arrive.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
