import { destinations } from "@/data/salamGeorgia";
import { SectionHeading } from "@/components/salam-georgia/ui/SectionHeading";

export function Destinations() {
  return (
    <section className="px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          className="max-w-2xl"
          eyebrow="Georgia destinations"
          title="Popular places we can include in your route"
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((dest, i) => {
            const featured = i === 1;
            return (
              <div
                className={`rounded-4xl border p-6 ${
                  featured
                    ? "border-[#315642]/30 bg-[#315642] text-[#fffaf0]"
                    : "border-[#d8c39d] bg-[#fffaf0]"
                }`}
                key={dest.name}
              >
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                    featured
                      ? "bg-white/15 text-[#ead6b4]"
                      : "bg-[#f4ead8] text-[#9b6d35]"
                  }`}
                >
                  {dest.tag}
                </span>
                <h3
                  className={`mt-3 text-2xl font-semibold ${
                    featured ? "text-[#fffaf0]" : "text-[#2c2118]"
                  }`}
                >
                  {dest.name}
                </h3>
                <p
                  className={`mt-2 text-sm leading-6 ${
                    featured ? "text-[#c5d8cc]" : "text-[#66513d]"
                  }`}
                >
                  {dest.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
