import Image from "next/image";
import {
  heroStats,
  routeChips,
  whatsappHref,
} from "@/data/salamGeorgiaHomepage";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#143f34] px-5 pb-16 pt-6 text-[#fbf4e6] sm:px-8 lg:px-12">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_6%_12%,rgba(214,168,79,0.22),transparent_28%),radial-gradient(circle_at_86%_8%,rgba(219,230,220,0.16),transparent_30%),linear-gradient(135deg,#143f34_0%,#0f3028_48%,#211913_100%)]" />
      <div className="absolute bottom-0 left-0 right-0 -z-10 h-32 bg-gradient-to-t from-[#fbf4e6] to-transparent" />

      <div className="mx-auto max-w-7xl">
        <header className="flex items-center justify-between py-4">
          <a
            className="font-serif text-xl font-semibold tracking-tight text-[#fbf4e6]"
            href="#top"
          >
            Salam Georgia Tours
          </a>
          <a
            className="hidden rounded-full border border-[#d6a84f]/50 px-5 py-3 text-sm font-semibold text-[#f6dfac] transition hover:border-[#d6a84f] hover:bg-[#d6a84f]/12 sm:inline-flex"
            href={whatsappHref}
          >
            WhatsApp Planning
          </a>
        </header>

        <div
          className="grid min-h-[calc(100vh-96px)] items-center gap-12 py-12 lg:grid-cols-[0.86fr_1.14fr] lg:py-18"
          id="top"
        >
          <div className="max-w-2xl">
            <p className="inline-flex rounded-full border border-[#d6a84f]/45 bg-[#fbf4e6]/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#f6dfac]">
              Private Georgia Trips for Gulf Travelers
            </p>
            <h1 className="mt-7 text-5xl font-semibold tracking-tight text-[#fff7e8] sm:text-6xl lg:text-7xl">
              Plan a Comfortable Private Trip to Georgia
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#dbe6dc]">
              Custom Georgia itineraries, private driver-guide support, airport
              transfers, family-friendly routes, and halal-friendly travel
              guidance for travelers from Saudi Arabia, UAE, Qatar, Kuwait,
              Bahrain, and Oman.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                className="rounded-full bg-[#d6a84f] px-7 py-4 text-center text-sm font-semibold uppercase tracking-[0.16em] text-[#211913] shadow-xl shadow-black/20 transition hover:bg-[#e5bd66] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d6a84f]"
                href="#trip-planner"
              >
                Plan My Trip
              </a>
              <a
                className="rounded-full border border-[#fbf4e6]/30 bg-[#fbf4e6]/8 px-7 py-4 text-center text-sm font-semibold uppercase tracking-[0.16em] text-[#fbf4e6] transition hover:bg-[#fbf4e6]/14 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fbf4e6]"
                href="#private-tours"
              >
                Explore Private Tours
              </a>
            </div>
            <div className="mt-8 grid max-w-xl grid-cols-3 gap-3 border-y border-[#fbf4e6]/14 py-5">
              {heroStats.map(([value, label]) => (
                <div key={label}>
                  <p className="text-2xl font-semibold text-[#f6dfac]">
                    {value}
                  </p>
                  <p className="mt-1 text-xs font-medium leading-5 text-[#dbe6dc]/85">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-3xl lg:mr-0">
            <div className="absolute -left-6 top-8 h-44 w-44 rounded-full bg-[#9f4f32]/30 blur-3xl" />
            <div className="absolute -right-8 bottom-12 h-56 w-56 rounded-full bg-[#d6a84f]/24 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-[#f6dfac]/25 bg-[#fbf4e6]/10 p-3 shadow-[0_34px_120px_rgba(0,0,0,0.32)]">
              <div className="relative min-h-[430px] overflow-hidden rounded-[1.5rem] sm:min-h-[560px]">
                <Image
                  alt="Private Georgia tour scene with a car, luggage, Old Tbilisi hills, and Caucasus mountain light"
                  className="object-cover"
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  src="/salam-georgia/georgia-family-private-tour.png"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,63,52,0.04)_0%,rgba(20,63,52,0.24)_48%,rgba(20,63,52,0.82)_100%)]" />
                <div className="absolute left-5 top-5 rounded-2xl border border-white/30 bg-[#fbf4e6]/88 p-4 text-[#211913] shadow-2xl backdrop-blur sm:left-8 sm:top-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9f4f32]">
                    Route note
                  </p>
                  <p className="mt-2 max-w-48 text-sm font-semibold leading-5">
                    Tbilisi morning, mountain air by sunset.
                  </p>
                </div>
                <div className="absolute bottom-5 left-5 right-5 rounded-[1.5rem] border border-white/18 bg-[#143f34]/88 p-5 text-[#fbf4e6] shadow-2xl backdrop-blur sm:bottom-8 sm:left-8 sm:right-auto sm:w-[420px]">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d6a84f]">
                        5-day family route
                      </p>
                      <p className="mt-2 text-xl font-semibold">
                        Tbilisi / Kazbegi / Kakheti
                      </p>
                    </div>
                    <span className="rounded-full bg-[#d6a84f] px-3 py-2 text-xs font-semibold text-[#211913]">
                      Private
                    </span>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {routeChips.slice(0, 4).map((chip) => (
                      <span
                        className="rounded-full border border-[#fbf4e6]/16 bg-[#fbf4e6]/10 px-3 py-1 text-xs font-semibold text-[#fbf4e6]"
                        key={chip}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {routeChips.map((chip) => (
                <span
                  className="rounded-full border border-[#d6a84f]/35 bg-[#fbf4e6]/10 px-4 py-2 text-sm font-semibold text-[#f6dfac]"
                  key={chip}
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
