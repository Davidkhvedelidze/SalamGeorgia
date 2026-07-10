import { steps } from "@/data/salamGeorgia";
import { SectionHeading } from "@/components/salam-georgia/ui/SectionHeading";

export function ExperienceFlow() {
  return (
    <section className="px-5 py-20 sm:px-8 lg:px-12" id="how-it-works">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          className="max-w-2xl"
          eyebrow="Experience flow"
          title="How your private Georgia trip works"
        />

        <div className="relative mt-14">
          {/* Dashed route line across all steps on desktop */}
          <div
            aria-hidden
            className="absolute left-[12.5%] right-[12.5%] top-6 hidden border-t-2 border-dashed border-[#d5ab64]/55 lg:block"
          />

          <ol className="relative grid gap-5 lg:grid-cols-4 lg:gap-4">
            {steps.map((step, i) => (
              <li
                className="rounded-4xl border border-[#d8c39d] bg-[#fffaf0] p-6 shadow-sm"
                key={step.title}
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-[#315642] text-sm font-semibold text-white ring-4 ring-[#f8f0df]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-[#2c2118]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#66513d]">
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
