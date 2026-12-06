"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { INSTITUTE } from "@/data/institute";

export function AnnouncementBar() {
  const items = INSTITUTE.announcements;
  const [activeIndex, setActiveIndex] = useState(0);

  function showPrevious() {
    setActiveIndex((index) => (index === 0 ? items.length - 1 : index - 1));
  }

  function showNext() {
    setActiveIndex((index) => (index + 1) % items.length);
  }

  return (
    <div
      className="flex min-h-10 w-full items-center gap-2 border-b border-white/10 bg-primary px-2 text-white sm:px-4"
      role="region"
      aria-label="Institute announcements"
    >
      <button
        type="button"
        onClick={showPrevious}
        aria-label="Previous announcement"
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <ChevronLeft aria-hidden="true" className="h-4 w-4" />
      </button>
      <p
        aria-live="polite"
        aria-atomic="true"
        className="min-w-0 flex-1 py-2 text-center text-xs font-medium leading-snug tracking-[0.01em] text-white/95 sm:text-[13px]"
      >
        {items[activeIndex]}
      </p>
      <button
        type="button"
        onClick={showNext}
        aria-label="Next announcement"
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <ChevronRight aria-hidden="true" className="h-4 w-4" />
      </button>
    </div>
  );
}
