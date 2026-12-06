"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Play,
  Video,
  ZoomIn,
} from "lucide-react";
import {
  FEATURED_VIDEO,
  GALLERY_ITEMS,
  type GalleryItem,
} from "@/data/gallery";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

// Curated 4 sharpest, watermark-free photos for the homepage bento showcase
const CURATED_PREVIEW_PHOTOS: GalleryItem[] = [
  GALLERY_ITEMS.find((i) => i.id === "photo-spoken-reading-board")!,
  GALLERY_ITEMS.find((i) => i.id === "photo-writing-practice")!,
  GALLERY_ITEMS.find((i) => i.id === "photo-award-grand-group")!,
  GALLERY_ITEMS.find((i) => i.id === "photo-award-senior-student-1")!,
];

const ALL_VIDEOS = GALLERY_ITEMS.filter((i) => i.type === "video");

export function GalleryPreview() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const activeVideo = ALL_VIDEOS[activeVideoIdx] ?? FEATURED_VIDEO;
  const activePhoto =
    lightboxIdx !== null ? CURATED_PREVIEW_PHOTOS[lightboxIdx] : null;

  function stepPhoto(dir: -1 | 1) {
    if (lightboxIdx === null) return;
    setLightboxIdx(
      (lightboxIdx + dir + CURATED_PREVIEW_PHOTOS.length) %
        CURATED_PREVIEW_PHOTOS.length,
    );
  }

  return (
    <section
      id="gallery"
      className="bg-surface-subtle py-14 sm:py-18 lg:py-22 border-b border-slate-200 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Clean Split Section Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
              <span className="h-[2px] w-5 rounded-full bg-gold" />
              <span>Inside Subhash Pally Campus</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[2.5rem] font-semibold leading-[1.12] text-slate-950">
              Real Classrooms,{" "}
              <span className="italic text-primary">Real Discipline</span>
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">
              Uniformed offline batches reading, writing, and celebrating annual
              achievements together in Falakata.
            </p>
          </div>

          <Link
            href="/gallery"
            className="self-start sm:self-auto inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(15,43,91,0.5)] hover:bg-navy-deep transition-all whitespace-nowrap shrink-0"
          >
            <span>Explore Full Gallery ({GALLERY_ITEMS.length} Items)</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Asymmetric Editorial Bento Grid: Video Reel + 2x2 Crisp Photo Mosaic */}
        <div className="mt-7 sm:mt-9 grid grid-cols-1 gap-4 lg:grid-cols-12 items-stretch">
          {/* Left Featured Classroom Video Card (5 cols) */}
          <button
            type="button"
            onClick={() => {
              setActiveVideoIdx(1); // Live offline session video first
              setVideoOpen(true);
            }}
            className="lg:col-span-5 relative overflow-hidden rounded-xl sm:rounded-2xl border border-slate-200 bg-slate-900 shadow-editorial aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[420px] text-left group cursor-pointer"
          >
            <img
              src={FEATURED_VIDEO.poster ?? CURATED_PREVIEW_PHOTOS[0].src}
              alt={FEATURED_VIDEO.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/35 to-slate-950/20 flex flex-col justify-between p-4 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-primary/95 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold text-gold border border-white/15">
                  <Video className="h-3.5 w-3.5" />
                  <span>2 Classroom Videos</span>
                </span>
                <span className="rounded-md bg-slate-950/60 backdrop-blur-md px-2.5 py-1 text-[11px] font-medium text-white/90 border border-white/15">
                  Tap to Play
                </span>
              </div>

              {/* Center Play Button Medallion */}
              <div className="flex items-center justify-center my-auto">
                <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-white/95 text-primary shadow-[0_12px_30px_rgba(0,0,0,0.4)] ring-4 ring-white/25 transition-transform duration-300 group-hover:scale-110">
                  <Play className="h-5 w-5 sm:h-6 sm:w-6 fill-primary ml-0.5" />
                </span>
              </div>

              <div className="space-y-1">
                <p className="font-heading text-lg sm:text-xl font-semibold text-white leading-snug">
                  {FEATURED_VIDEO.title}
                </p>
                <p className="text-xs text-white/80 leading-relaxed line-clamp-2">
                  Watch our real Falakata classroom sessions &amp; uniformed
                  student batches in action.
                </p>
              </div>
            </div>
          </button>

          {/* Right 2x2 Photo Mosaic (Compact 2-col on Mobile too!) */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-2.5 sm:gap-4">
            {CURATED_PREVIEW_PHOTOS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-900 aspect-[4/3.1] text-left group cursor-pointer shadow-xs"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className={cn(
                    "h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105",
                    idx >= 2 ? "object-[50%_22%]" : "object-center",
                  )}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/88 via-slate-950/20 to-transparent" />

                <span className="hidden sm:inline-flex absolute top-3 right-3 h-8 w-8 items-center justify-center rounded-lg bg-slate-950/55 text-white backdrop-blur-sm border border-white/15 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="h-4 w-4" />
                </span>

                <div className="absolute inset-x-0 bottom-0 px-3 sm:px-4 pb-3 sm:pb-3.5 pt-8">
                  <p className="text-[10px] sm:text-[11px] font-semibold text-gold truncate">
                    {item.dateLabel}
                  </p>
                  <p className="mt-0.5 font-sans text-xs sm:text-sm font-bold text-white leading-snug line-clamp-1">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Compact Summary Strip Linking to /gallery */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white px-4 sm:px-5 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 text-xs">
          <span className="inline-flex items-center gap-2 text-slate-600">
            <Camera className="h-4 w-4 text-primary shrink-0" />
            <span>
              Browse all <strong className="text-slate-900">22 real campus photographs</strong> &amp;{" "}
              <strong className="text-slate-900">2 classroom videos</strong> organized by category.
            </span>
          </span>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 font-bold text-primary hover:text-cobalt whitespace-nowrap shrink-0"
          >
            <span>Open Photo &amp; Video Gallery</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Classroom Video Player Modal (With Switcher Between Both Videos) */}
      <Dialog open={videoOpen} onOpenChange={setVideoOpen}>
        <DialogContent className="w-[94vw] max-w-xl rounded-xl border border-slate-200 bg-white p-0 overflow-hidden max-h-[92vh] flex flex-col">
          <DialogHeader className="border-b border-slate-200 bg-surface-subtle px-5 py-4 text-left shrink-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-deep">
              Offline Classroom Recording · Subhash Pally, Falakata
            </p>
            <DialogTitle className="font-heading text-lg sm:text-xl font-semibold normal-case tracking-normal text-slate-950 pr-8">
              {activeVideo.title}
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-600">
              {activeVideo.caption}
            </DialogDescription>
          </DialogHeader>

          <div className="p-4 sm:p-5 bg-slate-950 flex-1 flex items-center justify-center">
            <video
              key={activeVideo.id}
              src={activeVideo.src}
              poster={activeVideo.poster}
              controls
              playsInline
              autoPlay
              className="w-full max-h-[56vh] rounded-lg object-contain mx-auto"
            />
          </div>

          {ALL_VIDEOS.length > 1 && (
            <div className="border-t border-slate-200 bg-white px-5 py-3 flex items-center justify-between gap-2 shrink-0">
              <span className="text-xs font-medium text-slate-500">
                Switch Reel:
              </span>
              <div className="flex items-center gap-2">
                {ALL_VIDEOS.map((vid, idx) => (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => setActiveVideoIdx(idx)}
                    className={cn(
                      "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                      idx === activeVideoIdx
                        ? "bg-primary text-white"
                        : "border border-slate-200 bg-surface-subtle text-slate-700 hover:border-primary/40",
                    )}
                  >
                    Reel 0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Photo Lightbox Modal with Prev / Next Controls */}
      <Dialog
        open={Boolean(activePhoto)}
        onOpenChange={(open) => {
          if (!open) setLightboxIdx(null);
        }}
      >
        <DialogContent className="w-[94vw] max-w-3xl rounded-xl border border-slate-200 bg-white p-0 overflow-hidden max-h-[92vh] flex flex-col">
          {activePhoto && (
            <>
              <DialogHeader className="border-b border-slate-200 bg-surface-subtle px-5 py-4 text-left shrink-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-deep">
                  {activePhoto.dateLabel} · Photo 0{(lightboxIdx ?? 0) + 1} / 0
                  {CURATED_PREVIEW_PHOTOS.length}
                </p>
                <DialogTitle className="font-heading text-lg sm:text-xl font-semibold normal-case tracking-normal text-slate-950 pr-8">
                  {activePhoto.title}
                </DialogTitle>
                <DialogDescription className="text-xs text-slate-600">
                  {activePhoto.caption}
                </DialogDescription>
              </DialogHeader>

              <div className="p-4 sm:p-5 bg-slate-100/90 flex-1 flex items-center justify-center">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[60vh] w-auto object-contain rounded-lg border border-slate-200 bg-white shadow-sm"
                />
              </div>

              <div className="border-t border-slate-200 bg-white px-5 py-3.5 flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepPhoto(-1)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => stepPhoto(1)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary transition-colors cursor-pointer"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                >
                  <span>See All 24 Items</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
