import { trustItems } from "@/data/salamGeorgiaHomepage";

export function TrustStripSection() {
  return (
    <section className="px-5 py-7 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-3 rounded-[1.5rem] border border-[#d6a84f]/25 bg-white/70 px-5 py-5 text-sm font-semibold text-[#4f3b2d] shadow-[0_18px_60px_rgba(33,25,19,0.06)] sm:grid-cols-2 lg:grid-cols-5">
        {trustItems.map((item) => (
          <span className="flex items-center gap-3" key={item}>
            <span className="size-2 rounded-full bg-[#9f4f32]" />
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
