"use client";

import { INSTITUTE } from "@/data/institute";

export function AnnouncementBar() {
  const announcements = INSTITUTE.announcements;

  return (
    <div
      className="flex h-9 w-full items-center overflow-hidden border-b border-white/10 bg-primary text-white sm:h-10"
      role="region"
      aria-label="Institute announcements"
    >
      <div className="w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_16px,black_calc(100%-16px),transparent)]">
        <div
          className="animate-marquee items-center whitespace-nowrap"
          aria-hidden="true"
        >
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {announcements.map((announcement) => (
                <span
                  key={`${copy}-${announcement}`}
                  className="flex items-center gap-4 px-4 text-xs font-medium tracking-[0.01em] text-white/95 sm:gap-5 sm:px-5 sm:text-[13px]"
                >
                  <span>{announcement}</span>
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 shrink-0 rounded-full bg-gold"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <span className="sr-only">{announcements.join(". ")}</span>
    </div>
  );
}
