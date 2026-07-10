import { packages } from "@/data/salamGeorgia";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function Packages() {
  return (
    <section className="px-5 py-20 sm:px-8 lg:px-12" id="private-trips">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#9b6d35]">
              Private trip ideas
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#2c2118] sm:text-5xl">
              Private Georgia trip ideas
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#66513d]">
              Start with one of these flexible routes, or request a fully custom
              plan based on your dates, hotel location, family size, and travel
              pace.
            </p>
          </div>
          <a
            className="w-fit rounded-full border border-[#315642]/30 px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#315642] transition hover:bg-[#315642]/8"
            href="#plan-trip"
          >
            Request custom plan →
          </a>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {packages.map((pkg, i) => (
            <article
              className="relative flex flex-col rounded-4xl border border-[#d8c39d] bg-[#fffaf0] p-6 shadow-[0_20px_70px_rgba(53,38,24,0.07)]"
              key={pkg.id}
            >
              {pkg.featured && (
                <span className="absolute right-5 top-5 rounded-full bg-[#d5ab64] px-3.5 py-1.5 text-xs font-semibold text-[#2c2118]">
                  Most popular
                </span>
              )}
              <p className="text-sm font-semibold text-[#9b6d35]">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 pr-20 text-2xl font-semibold leading-tight text-[#2c2118]">
                {pkg.title}
              </h3>
              <p className="mt-3 text-base leading-7 text-[#66513d]">
                {pkg.description}
              </p>
              <ul className="mt-6 grid gap-3 text-sm font-medium text-[#4c3b2b]">
                {pkg.highlights.map((hl) => (
                  <li className="flex items-start gap-3" key={hl}>
                    <span
                      aria-hidden
                      className="mt-1.5 size-2 shrink-0 rounded-full bg-[#c07a46]"
                    />
                    {hl}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9b6d35]">
                  Plan on request
                </p>
                <a
                  className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-[#ead6b4] px-5 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#315642] transition hover:bg-[#dfc59b] focus-visible:ring-2 focus-visible:ring-[#315642] focus-visible:ring-offset-2"
                  href={buildWhatsAppLink(pkg.whatsappMessage)}
                  rel="noopener noreferrer"
                  target="_blank"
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
