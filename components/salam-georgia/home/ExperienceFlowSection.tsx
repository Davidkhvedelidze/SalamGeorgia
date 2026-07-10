import { steps } from "@/data/salamGeorgiaHomepage";

export function ExperienceFlowSection() {
  return (
    <section className="bg-[#dbe6dc] px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#9f4f32]">
            Experience flow
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#211913] sm:text-5xl">
            How your private Georgia trip works
          </h2>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-4">
          {steps.map((step, index) => (
            <article
              className="relative min-h-52 rounded-[1.5rem] border border-[#143f34]/12 bg-[#fbf4e6] p-6 shadow-[0_18px_50px_rgba(20,63,52,0.08)]"
              key={step}
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-[#143f34] text-sm font-semibold text-[#fbf4e6]">
                {index + 1}
              </span>
              <div className="my-6 h-px w-full bg-gradient-to-r from-[#9f4f32] via-[#d6a84f] to-transparent lg:absolute lg:left-16 lg:top-11 lg:my-0 lg:w-[calc(100%-3rem)]" />
              <h3 className="text-xl font-semibold leading-7 text-[#211913]">
                {step}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
