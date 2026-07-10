import { navLinks } from "@/data/salamGeorgia";
import { WhatsAppButton } from "@/components/salam-georgia/ui/WhatsAppButton";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#d8c39d]/60 bg-[#fffaf0]/92 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
        {/* Logo */}
        <a
          className="shrink-0 font-serif text-lg font-semibold tracking-tight text-[#2c2118] transition hover:text-[#315642]"
          href="/salam-georgia-tours"
        >
          Salam Georgia Tours
        </a>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <a
              className="text-sm font-medium text-[#5a4632] transition hover:text-[#2c2118]"
              href={link.href}
              key={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Desktop CTA */}
          <WhatsAppButton
            className="hidden rounded-full bg-[#315642] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#254334] sm:inline-flex"
          />

          {/* CSS-only mobile menu — no client JS needed */}
          <div className="relative lg:hidden">
            <input
              className="peer sr-only"
              id="salam-mobile-nav"
              type="checkbox"
            />
            <label
              aria-label="Toggle navigation"
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#d8c39d] text-[#5a4632] transition hover:bg-[#f4ead8] peer-checked:border-[#315642]/40 peer-checked:bg-[#f4ead8]"
              htmlFor="salam-mobile-nav"
            >
              <svg
                aria-hidden
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </label>

            {/* Dropdown panel */}
            <nav
              aria-label="Mobile navigation"
              className="pointer-events-none absolute right-0 top-[calc(100%+0.75rem)] w-64 rounded-2xl border border-[#d8c39d] bg-[#fffaf0] p-4 opacity-0 shadow-xl transition-opacity duration-200 peer-checked:pointer-events-auto peer-checked:opacity-100"
            >
              <ul className="grid gap-0.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      className="block rounded-xl px-4 py-3 text-sm font-medium text-[#5a4632] transition hover:bg-[#f4ead8] hover:text-[#2c2118]"
                      href={link.href}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li className="mt-3 border-t border-[#d8c39d]/60 pt-3">
                  <WhatsAppButton className="flex justify-center rounded-xl bg-[#315642] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#254334]" />
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
