import { trustItems } from "@/data/salamGeorgia";

export function TrustStrip() {
  return (
    <section aria-label="Trust signals" className="px-5 py-6 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl rounded-4xl border border-[#d8c39d] bg-[#fffaf0]/85 px-6 py-5 shadow-sm">
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-semibold text-[#5a4632]">
          {trustItems.map((item) => (
            <li className="flex items-center gap-3" key={item}>
              <span aria-hidden className="size-2 rounded-full bg-[#c07a46]" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
