import { faqs } from "@/data/salamGeorgia";
import { SectionHeading } from "@/components/salam-georgia/ui/SectionHeading";

export function Faq() {
  return (
    <section className="px-5 py-20 sm:px-8 lg:px-12" id="faq">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Before you plan your Georgia trip"
        />

        <div className="mt-10 grid gap-3">
          {faqs.map((faq) => (
            <details
              className="group rounded-3xl border border-[#d8c39d] bg-[#fffaf0] p-6"
              key={faq.question}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="text-lg font-semibold text-[#2c2118]">
                  {faq.question}
                </span>
                <span
                  aria-hidden
                  className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#d8c39d] text-lg text-[#9b6d35] transition group-open:rotate-45 group-open:border-[#315642] group-open:text-[#315642]"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 leading-7 text-[#66513d]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
