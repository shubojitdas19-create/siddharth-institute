"use client";

import { Play, ZoomIn } from "lucide-react";
import type { GalleryItem } from "@/data/gallery";
import { cn } from "@/lib/utils";

interface ShowcaseMediaCardProps {
  item: GalleryItem;
  onClick: () => void;
  aspectClass?: string;
  className?: string;
  showFooterCaption?: boolean;
}

export function ShowcaseMediaCard({
  item,
  onClick,
  aspectClass = "aspect-[16/10]",
  className,
  showFooterCaption = false,
}: ShowcaseMediaCardProps) {
  const isVideo = item.type === "video";
  const thumbSrc = isVideo ? (item.poster ?? item.src) : item.src;
  const displayTitle = item.thumbnailHook ?? item.title;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${isVideo ? "Watch video" : "View photo"}: ${item.title}`}
      className={cn(
        "group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-left shadow-[0_6px_22px_-12px_rgba(15,43,91,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-editorial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        className,
      )}
    >
      {/* Thumbnail Frame — Clean & Face-Safe */}
      <div className={cn("relative w-full overflow-hidden bg-slate-900", aspectClass)}>
        <img
          src={thumbSrc}
          alt={item.title}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className={cn(
            "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]",
            item.orientation === "portrait"
              ? "object-[50%_18%]"
              : "object-center",
          )}
        />

        {/* Subtle Bottom Vignette (keeps student faces clear & bright) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-slate-950/15"
        />

        {/* Single Top-Left Category Tag (Never wraps) */}
        <span className="absolute top-2.5 left-2.5 inline-flex items-center whitespace-nowrap rounded-md border border-white/15 bg-slate-950/75 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-gold backdrop-blur-md">
          {item.dateLabel ?? item.category}
        </span>

        {/* Bottom-Right Play / Zoom Pill (Face-Safe Corner Placement) */}
        {isVideo ? (
          <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1.5 text-[11px] font-bold text-slate-950 shadow-[0_6px_18px_rgba(0,0,0,0.35)] ring-2 ring-white/85 transition-transform duration-300 group-hover:scale-105">
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>Play</span>
          </span>
        ) : (
          <span className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-primary shadow-md transition-all duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-white">
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        )}
      </div>

      {/* Crisp Editorial Card Footer */}
      <div className="flex flex-1 flex-col justify-between gap-1 px-3.5 py-3 sm:px-4 sm:py-3.5">
        <h3 className="line-clamp-1 font-heading text-[14px] font-semibold leading-snug text-slate-950 transition-colors group-hover:text-primary sm:line-clamp-2 sm:text-[15px]">
          {displayTitle}
        </h3>
        {showFooterCaption ? (
          <p className="hidden line-clamp-2 text-[12px] leading-relaxed text-slate-600 sm:block">
            {item.caption}
          </p>
        ) : (
          <p className="text-[11px] font-medium text-slate-500">
            {isVideo ? "Classroom Video · Subhash Pally" : "Campus Moment · Falakata"}
          </p>
        )}
      </div>
    </button>
  );
}
