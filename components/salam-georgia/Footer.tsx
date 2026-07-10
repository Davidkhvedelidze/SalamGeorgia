import { navLinks } from "@/data/salamGeorgia";
import { WhatsAppButton } from "@/components/salam-georgia/ui/WhatsAppButton";

export function Footer() {
  return (
    <footer className="border-t border-[#d8c39d] bg-[#fffaf0] px-5 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <p className="font-serif text-xl font-semibold text-[#2c2118]">
              Salam Georgia Tours
            </p>
            <p className="mt-1.5 text-sm text-[#66513d]">
              Private Georgia trips for Gulf travelers
            </p>
            <p className="mt-3 text-xs text-[#9b6d35]">
              Custom itineraries · Private driver-guide support ·
              Family-friendly routes
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7 gap-y-3">
            {navLinks.map((link) => (
              <a
                className="text-sm text-[#66513d] transition hover:text-[#2c2118]"
                href={link.href}
                key={link.href}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <WhatsAppButton className="rounded-full bg-[#315642] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#254334] focus-visible:ring-2 focus-visible:ring-[#315642] focus-visible:ring-offset-2" />
        </div>
      </div>
    </footer>
  );
}
