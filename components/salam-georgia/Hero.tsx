import { WhatsAppButton } from "@/components/salam-georgia/ui/WhatsAppButton";

const routeChips = ["Tbilisi", "Kazbegi", "Kakheti", "Gudauri", "Batumi"];

const itinerary = [
  { day: "Day 1", label: "Tbilisi arrival" },
  { day: "Day 2", label: "Kazbegi mountain route" },
  { day: "Day 3", label: "Kakheti or Mtskheta" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-5 pb-10 pt-14 sm:px-8 sm:pt-20 lg:px-12 lg:pt-24">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(181,116,72,0.15),transparent_30%),radial-gradient(circle_at_85%_20%,rgba(49,86,66,0.12),transparent_32%),linear-gradient(180deg,#fffbf0_0%,#f8f0df_55%,#f4e4c9_100%)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.88fr] lg:gap-16">
        {/* Left — text */}
        <div>
          <span className="inline-flex rounded-full border border-[#cda35d]/40 bg-[#fff7e8]/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#8f5f2f]">
            Private Georgia Trips for Gulf Travelers
          </span>

          <h1 className="mt-7 text-[2.75rem] font-semibold leading-[1.1] tracking-tight text-[#2c2118] sm:text-6xl lg:text-7xl">
            Plan a comfortable private trip to Georgia
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-[#66513d]">
            Custom Georgia itineraries, private driver-guide support, airport
            transfers, family-friendly routes, and halal-friendly travel
            guidance for travelers from Saudi Arabia, UAE, Qatar, Kuwait,
            Bahrain, and Oman.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              className="rounded-full bg-[#315642] px-7 py-4 text-center text-sm font-semibold uppercase tracking-[0.16em] text-white shadow-xl shadow-[#315642]/20 transition hover:bg-[#254334] focus-visible:ring-2 focus-visible:ring-[#315642] focus-visible:ring-offset-2"
              href="#plan-trip"
            >
              Plan My Trip
            </a>
            <a
              className="rounded-full border border-[#315642]/30 bg-white/40 px-7 py-4 text-center text-sm font-semibold uppercase tracking-[0.16em] text-[#315642] transition hover:bg-white focus-visible:ring-2 focus-visible:ring-[#315642] focus-visible:ring-offset-2"
              href="#private-trips"
            >
              Explore Private Tours
            </a>
          </div>

          <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-[#745c44]">
            {["WhatsApp support", "Private driver-guide", "Family-friendly routes"].map(
              (item) => (
                <span className="flex items-center gap-2" key={item}>
                  <span aria-hidden className="size-1.5 rounded-full bg-[#c07a46]" />
                  {item}
                </span>
              ),
            )}
          </p>
        </div>

        {/* Right — CSS travel visual */}
        <div className="relative mx-auto w-full max-w-lg lg:mr-0">
          <div
            aria-hidden
            className="absolute -left-6 top-8 h-52 w-52 rounded-full bg-[#c07a46]/16 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute -right-6 bottom-6 h-60 w-60 rounded-full bg-[#315642]/12 blur-3xl"
          />

          {/* Outer frame */}
          <div className="relative overflow-hidden rounded-[2.5rem] border border-[#d4bd94] bg-[#e8d4b0] p-3.5 shadow-[0_32px_100px_rgba(44,33,24,0.18)]">
            {/* Inner canvas */}
            <div className="relative min-h-125 overflow-hidden rounded-4xl bg-[#2d4d3a] p-5">
              {/* Sky-to-landscape gradient */}
              <div className="absolute inset-x-0 bottom-0 h-60 bg-[linear-gradient(180deg,transparent_0%,#3a5e47_25%,#b87240_52%,#d5ab64_66%,#f0d49a_78%,#fffbec_100%)]" />

              {/* Mountain silhouettes */}
              <div
                aria-hidden
                className="absolute bottom-[44%] left-0 right-0 flex items-end justify-between px-4"
              >
                <div className="h-24 w-32 rounded-t-[55%] bg-[#1e3a2a]/75" />
                <div className="h-32 w-44 rounded-t-[55%] bg-[#19302a]/80" />
                <div className="h-20 w-28 rounded-t-[55%] bg-[#243e30]/65" />
              </div>

              {/* Route dots and dashed line */}
              <div
                aria-hidden
                className="absolute bottom-[32%] left-[12%] right-[12%] h-px border-t-2 border-dashed border-white/35"
              />
              <div
                aria-hidden
                className="absolute bottom-[32%] left-[12%] size-3 -translate-y-1/2 rounded-full bg-white ring-2 ring-[#315642]"
              />
              <div
                aria-hidden
                className="absolute bottom-[32%] left-[50%] size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d5ab64] ring-2 ring-white/50"
              />
              <div
                aria-hidden
                className="absolute bottom-[32%] right-[12%] size-3 -translate-y-1/2 rounded-full bg-white/70 ring-2 ring-white/30"
              />

              {/* Floating route note — top right */}
              <div className="absolute right-4 top-4 max-w-42 rounded-2xl bg-white/95 p-3.5 shadow-xl">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9b6d35]">
                  Private route
                </p>
                <p className="mt-1.5 text-sm font-semibold leading-5 text-[#2c2118]">
                  Tbilisi morning,
                  <br />
                  mountain air by sunset.
                </p>
              </div>

              {/* Floating itinerary card — bottom */}
              <div className="absolute bottom-16 left-4 right-4 rounded-3xl bg-[#fffaf0]/96 p-4 shadow-2xl">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9b6d35]">
                  Sample 3-day itinerary
                </p>
                <ul className="mt-3 grid gap-2">
                  {itinerary.map((item) => (
                    <li className="flex items-center gap-3" key={item.day}>
                      <span className="shrink-0 rounded-full bg-[#315642] px-2.5 py-1 text-[10px] font-semibold text-white">
                        {item.day}
                      </span>
                      <span className="text-sm font-medium text-[#2c2118]">
                        {item.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* WhatsApp badge */}
              <div className="absolute bottom-5 right-6 rounded-full bg-[#fffaf0] px-3.5 py-2 text-xs font-semibold text-[#315642] shadow-lg">
                WhatsApp support
              </div>
            </div>
          </div>

          {/* Route chips below card */}
          <div className="mt-4 flex flex-wrap justify-center gap-2" aria-hidden>
            {routeChips.map((chip) => (
              <span
                className="rounded-full border border-[#d1b98d] bg-[#fffaf0] px-4 py-2 text-sm font-semibold text-[#67482b]"
                key={chip}
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
