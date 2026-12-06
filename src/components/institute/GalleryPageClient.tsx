"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Film,
  MapPin,
  Play,
  ZoomIn,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/gallery";
import { INSTITUTE } from "@/data/institute";
import { cn } from "@/lib/utils";
import { MotionReveal } from "./MotionReveal";

type FilterId = "all" | GalleryCategory;

const VIDEO_ITEMS = GALLERY_ITEMS.filter((item) => item.type === "video");
const PHOTO_COUNT = GALLERY_ITEMS.filter((item) => item.type === "photo").length;

export function GalleryPageClient() {
  const [selectedCategory, setSelectedCategory] = useState<FilterId>("all");
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const filteredPhotos = filteredItems.filter((item) => item.type === "photo");

  const activePhoto: GalleryItem | null =
    activePhotoIndex !== null ? filteredPhotos[activePhotoIndex] ?? null : null;

  const activeVideo: GalleryItem | null =
    activeVideoIndex !== null ? VIDEO_ITEMS[activeVideoIndex] ?? null : null;

  function handleSelectCategory(id: FilterId) {
    setSelectedCategory(id);
    setActivePhotoIndex(null);
  }

  function openMedia(item: GalleryItem) {
    if (item.type === "video") {
      const idx = VIDEO_ITEMS.findIndex((v) => v.id === item.id);
      setActiveVideoIndex(idx >= 0 ? idx : 0);
      return;
    }
    const idx = filteredPhotos.findIndex((p) => p.id === item.id);
    setActivePhotoIndex(idx >= 0 ? idx : 0);
  }

  function stepPhoto(delta: number) {
    if (activePhotoIndex === null || filteredPhotos.length === 0) return;
    setActivePhotoIndex(
      (activePhotoIndex + delta + filteredPhotos.length) %
        filteredPhotos.length,
    );
  }

  useEffect(() => {
    if (activePhotoIndex === null) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight") {
        setActivePhotoIndex((prev) =>
          prev === null || filteredPhotos.length === 0
            ? null
            : (prev + 1) % filteredPhotos.length,
        );
      } else if (e.key === "ArrowLeft") {
        setActivePhotoIndex((prev) =>
          prev === null || filteredPhotos.length === 0
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length,
        );
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhotoIndex, filteredPhotos.length]);

  return (
    <div className="bg-white">
      {/* 1. COMPACT EDITORIAL HEADER */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-surface-subtle/60 to-white py-5 sm:py-7">
        <div className="site-container space-y-3 sm:space-y-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-slate-500"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span className="text-slate-300">/</span>
            <span className="font-semibold text-primary">Gallery</span>
          </nav>

          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="space-y-1.5 sm:space-y-2">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-deep sm:text-xs">
                <span className="h-[2px] w-4 rounded-full bg-gold" />
                <span>Campus Gallery · Falakata</span>
              </div>
              <h1 className="font-heading text-[1.75rem] font-semibold leading-[1.1] text-slate-950 sm:text-4xl lg:text-[2.65rem]">
                Campus Life &amp;{" "}
                <span className="italic text-primary">Annual Awards</span>
              </h1>
              <p className="max-w-xl text-xs leading-relaxed text-slate-600 sm:text-sm">
                Authentic offline classrooms, spoken sessions, and Annual
                Achievement Award moments from Subhash Pally, Falakata.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs">
                <Camera className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>{PHOTO_COUNT} Photos</span>
              </span>
              <a
                href="#videos"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Film className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                <span>{VIDEO_ITEMS.length} Reels</span>
              </a>
              <span className="inline-flex items-center rounded-full bg-primary/8 px-3 py-1.5 text-xs font-semibold text-primary">
                100% Real Offline
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED CLASSROOM VIDEO REELS */}
      <MotionReveal>
      <section
        id="videos"
        className="border-b border-slate-200 bg-surface-subtle section-padding-compact"
      >
        <div className="site-container space-y-5">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
                <Film className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Classroom Reels ({VIDEO_ITEMS.length})</span>
              </div>
              <h2 className="font-heading text-2xl font-semibold text-slate-950 sm:text-3xl">
                Watch Our{" "}
                <span className="italic text-primary">
                  Classrooms in Action
                </span>
              </h2>
            </div>
            <p className="text-xs text-slate-600 sm:text-sm">
              Tap a reel to play with audio.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
            {VIDEO_ITEMS.map((video, idx) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setActiveVideoIndex(idx)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xs transition-all hover:shadow-editorial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-950">
                  <img
                    src={video.poster}
                    alt={video.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-slate-950/35 transition-colors group-hover:bg-slate-950/25" />
                  <span className="absolute top-3 left-3 rounded-md border border-white/15 bg-primary/95 px-2.5 py-1 text-[10.5px] font-semibold text-gold">
                    Reel 0{idx + 1} · {video.dateLabel}
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-13 w-13 items-center justify-center rounded-full bg-gold text-slate-950 shadow-xl transition-transform duration-300 group-hover:scale-110 sm:h-15 sm:w-15">
                      <Play className="ml-0.5 h-5 w-5 fill-current sm:h-6 sm:w-6" />
                    </span>
                  </span>
                </div>
                <div className="space-y-1 p-4 sm:p-5">
                  <h3 className="font-heading text-base font-semibold text-slate-950 transition-colors group-hover:text-primary sm:text-lg">
                    {video.title}
                  </h3>
                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                    {video.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
      </MotionReveal>

      {/* 3. FILTERABLE PHOTO & VIDEO ARCHIVE */}
      <MotionReveal>
      <section className="border-b border-slate-200 bg-white section-padding-compact">
        <div className="site-container space-y-5">
          <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
                <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Complete Campus Archive</span>
              </div>
              <h2 className="font-heading text-2xl font-semibold text-slate-950 sm:text-3xl">
                Browse by{" "}
                <span className="italic text-primary">Campus Moment</span>
              </h2>
            </div>

            <p className="text-xs font-semibold text-slate-600">
              Showing{" "}
              <span className="text-primary">{filteredItems.length}</span> of{" "}
              {GALLERY_ITEMS.length} items
            </p>
          </div>

          {/* Responsive Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap gap-2"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const count =
                cat.id === "all"
                  ? GALLERY_ITEMS.length
                  : GALLERY_ITEMS.filter((i) => i.category === cat.id).length;
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectCategory(cat.id)}
                  className={cn(
                    "inline-flex h-9.5 cursor-pointer items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition-all sm:px-3.5",
                    active
                      ? "border-primary bg-primary text-white shadow-xs"
                      : "border-slate-200 bg-surface-subtle text-slate-700 hover:border-primary/40 hover:bg-white hover:text-primary",
                  )}
                >
                  <span>{cat.label}</span>
                  <span
                    className={cn(
                      "rounded px-1.5 py-0.5 font-mono text-[10.5px]",
                      active
                        ? "bg-white/15 text-gold"
                        : "bg-white text-slate-500",
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 2-Col Mobile / 3-4 Col Desktop Media Grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4 xl:gap-5">
            {filteredItems.map((item) => {
              const isVideo = item.type === "video";
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openMedia(item)}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-xs transition-all hover:shadow-editorial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:rounded-2xl"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                    <img
                      src={isVideo ? item.poster : item.src}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className={cn(
                        "h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]",
                        item.orientation === "portrait"
                          ? "object-[50%_18%]"
                          : "object-center",
                      )}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />

                    <span className="hidden sm:inline-block absolute top-2.5 left-2.5 rounded-md border border-white/15 bg-primary/90 px-2 py-0.5 text-[10px] font-semibold text-gold backdrop-blur-sm">
                      {item.dateLabel ?? item.category}
                    </span>

                    {isVideo ? (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-slate-950 shadow-lg transition-transform group-hover:scale-110 sm:h-12 sm:w-12">
                          <Play className="ml-0.5 h-4 w-4 fill-current sm:h-5 sm:w-5" />
                        </span>
                      </span>
                    ) : (
                      <span className="absolute right-2 bottom-2 flex h-7 w-7 items-center justify-center rounded-md bg-white/90 text-primary transition-colors group-hover:bg-primary group-hover:text-white sm:right-2.5 sm:bottom-2.5">
                        <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between space-y-1 p-3 sm:p-4">
                    <h3 className="line-clamp-2 font-heading text-[13px] font-semibold leading-snug text-slate-950 transition-colors group-hover:text-primary sm:text-[15px]">
                      {item.title}
                    </h3>
                    <p className="hidden line-clamp-2 text-[11.5px] leading-relaxed text-slate-600 sm:block">
                      {item.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
      </MotionReveal>

      {/* 4. CAMPUS VISIT CTA */}
      <section className="bg-surface-subtle section-padding-compact">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-5 rounded-2xl bg-primary p-6 text-white shadow-editorial sm:p-9 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>{INSTITUTE.contact.shortAddress}</span>
              </div>
              <h2 className="font-heading text-2xl font-semibold leading-tight text-white sm:text-3xl">
                Experience Our{" "}
                <span className="italic text-gold">
                  Offline Classrooms in Person
                </span>
              </h2>
              <p className="text-xs text-white/85 sm:text-sm">
                Visit Subhash Pally (1st Lane), Falakata to meet Siddhartha Sir
                and choose the right batch for your ward.
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <Link
                href="/#admissions"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gold px-5 text-sm font-bold text-slate-950 transition-colors hover:bg-gold/90"
              >
                <span>Reserve Your Seat</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <span>Campus Map &amp; Contact</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PHOTO LIGHTBOX MODAL */}
      <Dialog
        open={activePhoto !== null}
        onOpenChange={(open) => {
          if (!open) setActivePhotoIndex(null);
        }}
      >
        <DialogContent className="flex max-h-[90dvh] flex-col gap-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-0 sm:max-w-4xl">
          {activePhoto && activePhotoIndex !== null && (
            <>
              <DialogHeader className="shrink-0 border-b border-slate-200 bg-surface-subtle px-5 py-3.5 pr-12 text-left">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-gold-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-gold-deep">
                    {activePhotoIndex + 1} / {filteredPhotos.length}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {activePhoto.dateLabel ?? activePhoto.category}
                  </span>
                </div>
                <DialogTitle className="mt-1 font-heading text-base font-semibold normal-case tracking-normal text-slate-950 sm:text-lg">
                  {activePhoto.title}
                </DialogTitle>
                <DialogDescription className="mt-0.5 line-clamp-2 text-xs text-slate-600">
                  {activePhoto.caption}
                </DialogDescription>
              </DialogHeader>

              <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-slate-950 p-2 sm:p-4">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[60vh] w-auto max-w-full rounded-lg object-contain"
                />
              </div>

              <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-3">
                <p className="hidden text-[11.5px] text-slate-500 sm:block">
                  Use Left / Right arrow keys to browse photos.
                </p>
                <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center">
                  <button
                    type="button"
                    onClick={() => stepPhoto(-1)}
                    className="inline-flex h-9 cursor-pointer items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:border-primary hover:text-primary"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => stepPhoto(1)}
                    className="inline-flex h-9 cursor-pointer items-center justify-center gap-1 rounded-lg bg-primary px-3.5 text-xs font-semibold text-white transition-colors hover:bg-navy-deep"
                  >
                    <span>Next Photo</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* CLASSROOM VIDEO PLAYER MODAL */}
      <Dialog
        open={activeVideo !== null}
        onOpenChange={(open) => {
          if (!open) setActiveVideoIndex(null);
        }}
      >
        <DialogContent className="flex max-h-[90dvh] flex-col gap-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-0 sm:max-w-2xl">
          {activeVideo && activeVideoIndex !== null && (
            <>
              <DialogHeader className="shrink-0 border-b border-slate-200 bg-surface-subtle px-5 py-3.5 pr-12 text-left">
                <DialogTitle className="font-heading text-base font-semibold normal-case tracking-normal text-slate-950 sm:text-lg">
                  {activeVideo.title}
                </DialogTitle>
                <DialogDescription className="mt-0.5 line-clamp-2 text-xs text-slate-600">
                  {activeVideo.caption}
                </DialogDescription>
              </DialogHeader>

              <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-slate-950">
                <video
                  key={activeVideo.id}
                  src={activeVideo.src}
                  poster={activeVideo.poster}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[60vh] w-full object-contain"
                />
              </div>

              <div className="grid shrink-0 grid-cols-2 gap-2 border-t border-slate-200 bg-white px-5 py-3">
                {VIDEO_ITEMS.map((v, idx) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setActiveVideoIndex(idx)}
                    className={cn(
                      "inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors",
                      idx === activeVideoIndex
                        ? "border-primary bg-primary text-white"
                        : "border-slate-300 bg-white text-slate-700 hover:border-primary hover:text-primary",
                    )}
                  >
                    <Play
                      className="h-3.5 w-3.5 shrink-0 fill-current"
                      aria-hidden="true"
                    />
                    <span className="truncate">Reel 0{idx + 1}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
