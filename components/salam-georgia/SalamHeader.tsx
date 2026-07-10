"use client";

import { useState } from "react";
import { buildWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/whatsapp";

const navLinks = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#private-trips", label: "Private trips" },
  { href: "#comfort", label: "Comfort" },
  { href: "#plan-trip", label: "Plan your trip" },
  { href: "#faq", label: "FAQ" },
];

export function SalamHeader() {
  const [open, setOpen] = useState(false);
  const waHref = buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <header className="sticky top-0 z-50 border-b border-[#d8c39d]/60 bg-[#fffaf0]/92 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
        <a
          className="shrink-0 font-serif text-lg font-semibold tracking-tight text-[#2c2118] transition hover:text-[#315642]"
          href="/salam-georgia-tours"
        >
          Salam Georgia Tours
        </a>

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
          <a
            className="hidden rounded-full bg-[#315642] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#254334] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315642] sm:inline-flex"
            href={waHref}
            rel="noopener noreferrer"
            target="_blank"
          >
            Chat on WhatsApp
          </a>

          <button
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            className="flex size-10 items-center justify-center rounded-full border border-[#d8c39d] text-[#5a4632] transition hover:bg-[#f4ead8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#315642] lg:hidden"
            onClick={() => setOpen((v) => !v)}
            type="button"
          >
            {open ? (
              <svg
                aria-hidden
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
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
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#d8c39d]/60 bg-[#fffaf0] px-5 pb-4 pt-2 lg:hidden"
        >
          <ul className="grid gap-0.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-[#5a4632] transition hover:bg-[#f4ead8] hover:text-[#2c2118]"
                  href={link.href}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-3 border-t border-[#d8c39d]/60 pt-3">
              <a
                className="flex justify-center rounded-xl bg-[#315642] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#254334]"
                href={waHref}
                onClick={() => setOpen(false)}
                rel="noopener noreferrer"
                target="_blank"
              >
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
