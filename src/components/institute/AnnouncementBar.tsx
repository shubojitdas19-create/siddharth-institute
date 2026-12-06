"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { INSTITUTE } from "@/data/institute";

export function AnnouncementBar() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div
      className="flex h-10 w-full items-center gap-2 border-b border-white/10 bg-primary px-2 text-white sm:px-4"
      role="region"
      aria-label="Institute announcements"
    >
      <div className="flex h-7 shrink-0 items-center gap-1.5 rounded-md border border-gold/40 bg-white/5 px-2 text-[10px] font-bold uppercase tracking-[0.12em] text-gold sm:px-2.5 sm:text-[11px]">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
        <span className="sm:hidden">News</span>
        <span className="hidden sm:inline">Institute updates</span>
      </div>

      <div className="min-w-0 flex-1 overflow-hidden">
        <div
          className={`animate-marquee items-center whitespace-nowrap ${isPaused ? "is-paused" : ""}`}
          aria-hidden="true"
        >
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {INSTITUTE.announcements.map((announcement) => (
                <span
                  key={`${copy}-${announcement}`}
                  className="flex items-center gap-5 px-3 text-xs font-medium tracking-[0.01em] text-white/95 sm:px-5 sm:text-[13px]"
                >
                  <span>{announcement}</span>
                  <span aria-hidden="true" className="h-1 w-1 shrink-0 rounded-full bg-gold" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <span className="sr-only">{INSTITUTE.announcements.join(". ")}</span>
      <button
        type="button"
        onClick={() => setIsPaused((paused) => !paused)}
        aria-label={isPaused ? "Resume announcements" : "Pause announcements"}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        {isPaused ? (
          <Play aria-hidden="true" className="h-3.5 w-3.5" />
        ) : (
          <Pause aria-hidden="true" className="h-3.5 w-3.5" />
        )}
      </button>
    </div>
  );
}
