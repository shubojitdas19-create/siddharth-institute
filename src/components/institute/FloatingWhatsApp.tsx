"use client";

import { INSTITUTE } from "@/data/institute";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsApp() {
  return (
    <a
      href={INSTITUTE.contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Siddhartha Institute on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center rounded-full shadow-[0_10px_28px_-4px_rgba(37,211,102,0.55)] transition-transform duration-200 hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
    >
      <span
        aria-hidden="true"
        className="animate-pulse-ring absolute inset-0 rounded-full bg-[#25D366]/45"
      />
      <WhatsAppIcon className="relative h-13 w-13 sm:h-14 sm:w-14 drop-shadow-sm" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 sm:block">
        Chat on WhatsApp
      </span>
    </a>
  );
}
