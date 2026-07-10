import { faqs } from "@/data/salamGeorgiaHomepage";

export function FaqSection() {
  return (
    <section className="px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#9f4f32]">
          FAQ
        </p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#211913] sm:text-5xl">
          Before you plan your Georgia trip
        </h2>
        <div className="mt-10 grid gap-4">
          {faqs.map((faq) => (
            <details
              className="group rounded-[1.25rem] border border-[#d6a84f]/25 bg-white p-6 shadow-[0_16px_50px_rgba(33,25,19,0.06)]"
              key={faq.question}
            >
              <summary className="cursor-pointer list-none text-lg font-semibold text-[#211913]">
                {faq.question}
              </summary>
              <p className="mt-4 leading-7 text-[#5b4a3e]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
