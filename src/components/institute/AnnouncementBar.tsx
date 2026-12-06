"use client";

import { INSTITUTE } from "@/data/institute";

export function AnnouncementBar() {
  const items = INSTITUTE.announcements;

  return (
    <div
      className="relative w-full overflow-hidden bg-primary text-white border-b border-white/10"
      role="region"
      aria-label="Institute announcements"
    >
      {/* Subtle side edge fade for seamless scrolling */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-14 bg-gradient-to-r from-primary to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-14 bg-gradient-to-l from-primary to-transparent"
      />

      <div className="py-2 text-xs sm:text-[13px] font-medium tracking-[0.01em]">
        <div className="animate-marquee flex items-center whitespace-nowrap">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex items-center shrink-0"
            >
              {items.map((text, idx) => (
                <span key={`${dupIndex}-${idx}`} className="inline-flex items-center">
                  <span className="px-4 sm:px-5 text-white/95">{text}</span>
                  <span
                    aria-hidden="true"
                    className="text-gold font-bold select-none"
                  >
                    ·
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
