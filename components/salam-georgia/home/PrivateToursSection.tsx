import { packages } from "@/data/salamGeorgiaHomepage";

export function PrivateToursSection() {
  return (
    <section className="px-5 py-20 sm:px-8 lg:px-12" id="private-tours">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#9f4f32]">
              Private tour ideas
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#211913] sm:text-5xl">
              Choose a starting route, then make it yours
            </h2>
          </div>
          <a
            className="w-fit rounded-full border border-[#143f34]/25 px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#143f34] transition hover:bg-[#143f34]/8"
            href="#trip-planner"
          >
            Request custom plan
          </a>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {packages.map((tour, index) => (
            <article
              className="group flex min-h-full flex-col overflow-hidden rounded-[1.5rem] border border-[#d6a84f]/25 bg-white shadow-[0_22px_80px_rgba(33,25,19,0.08)] transition hover:-translate-y-1 hover:shadow-[0_30px_90px_rgba(33,25,19,0.12)]"
              key={tour.title}
            >
              <div className="h-2 bg-gradient-to-r from-[#143f34] via-[#9f4f32] to-[#d6a84f]" />
              <div className="flex flex-1 flex-col p-7">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#9f4f32]">
                  Private route 0{index + 1}
                </p>
                <h3 className="mt-5 text-2xl font-semibold leading-8 text-[#211913]">
                  {tour.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-[#5b4a3e]">
                  {tour.description}
                </p>
                <ul className="mt-7 grid gap-3 text-sm font-medium text-[#3d3129]">
                  {tour.highlights.map((highlight) => (
                    <li className="flex gap-3" key={highlight}>
                      <span className="mt-2 size-2 rounded-full bg-[#d6a84f]" />
                      {highlight}
                    </li>
                  ))}
                </ul>
                <a
                  className="mt-8 inline-flex w-fit rounded-full bg-[#143f34] px-5 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#fbf4e6] transition hover:bg-[#0f3028]"
                  href="#trip-planner"
                >
                  Request This Trip
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
