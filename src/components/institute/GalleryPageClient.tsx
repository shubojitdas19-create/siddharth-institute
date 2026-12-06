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
  Sparkles,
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
      {/* 1. EDITORIAL HEADER */}
      <section className="bg-white border-b border-slate-200 pt-8 pb-12 sm:pt-12 sm:pb-16 overflow-x-clip">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-7">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-slate-500"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-primary font-semibold">
              Photo &amp; Video Gallery
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-deep">
                <span className="h-[2px] w-5 rounded-full bg-gold" />
                <span>Real Offline Classrooms &amp; Annual Stage Moments</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-[3.05rem] font-semibold leading-[1.09] text-slate-950">
                Inside Our Falakata Campus &amp;{" "}
                <span className="italic text-primary">Annual Celebrations</span>
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600 max-w-2xl">
                Every photo and classroom reel below is captured straight from
                our offline batches in Subhash Pally, Falakata—showing real
                notebooks, uniformed classroom discipline, and our Annual
                Achievement Award Giving Ceremonies.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-slate-200 bg-surface-subtle/80 p-3.5 text-center sm:text-left">
                <p className="font-heading text-2xl font-semibold text-primary leading-none">
                  {PHOTO_COUNT}
                </p>
                <p className="mt-1.5 text-[11.5px] font-semibold text-slate-700 leading-snug">
                  Real Campus Photos
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-surface-subtle/80 p-3.5 text-center sm:text-left">
                <p className="font-heading text-2xl font-semibold text-primary leading-none">
                  {VIDEO_ITEMS.length}
                </p>
                <p className="mt-1.5 text-[11.5px] font-semibold text-slate-700 leading-snug">
                  Classroom Reels
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-surface-subtle/80 p-3.5 text-center sm:text-left">
                <p className="font-heading text-2xl font-semibold text-primary leading-none">
                  100%
                </p>
                <p className="mt-1.5 text-[11.5px] font-semibold text-slate-700 leading-snug">
                  Authentic Offline
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED CLASSROOM VIDEO REELS */}
      <section
        id="videos"
        className="bg-surface-subtle border-b border-slate-200 py-12 sm:py-16 overflow-x-clip"
      >
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
                <Film className="h-3.5 w-3.5" />
                <span>Live Offline Classroom Reels ({VIDEO_ITEMS.length})</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-slate-950">
                Watch Our{" "}
                <span className="italic text-primary">
                  Classrooms in Action
                </span>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              Tap either reel to watch with sound in our classroom player.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {VIDEO_ITEMS.map((video, idx) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setActiveVideoIndex(idx)}
                className="group text-left overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-editorial transition-all focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <div className="relative aspect-[16/9] bg-slate-950 overflow-hidden">
                  <img
                    src={video.poster}
                    alt={video.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/30 transition-colors" />
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="rounded-md bg-primary/95 px-2.5 py-1 text-[10.5px] font-semibold text-gold border border-white/15">
                      Reel 0{idx + 1} · {video.dateLabel}
                    </span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-gold text-slate-950 shadow-xl transition-transform duration-300 group-hover:scale-110">
                      <Play className="h-6 w-6 fill-current ml-0.5" />
                    </span>
                  </div>
                </div>
                <div className="p-5 space-y-1.5">
                  <h3 className="font-heading text-lg font-semibold text-slate-950 group-hover:text-primary transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
                    {video.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. COMPLETE FILTERABLE PHOTO & VIDEO ARCHIVE */}
      <section className="bg-white border-b border-slate-200 py-14 sm:py-18 lg:py-22 overflow-x-clip">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-7">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
                <Camera className="h-3.5 w-3.5" />
                <span>Complete Campus Archive</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-slate-950">
                Browse by{" "}
                <span className="italic text-primary">Campus Moment</span>
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-surface-subtle px-3.5 py-2 text-xs font-semibold text-slate-700 self-start lg:self-auto">
              <Sparkles className="h-3.5 w-3.5 text-gold-deep shrink-0" />
              <span>
                Showing{" "}
                <strong className="text-primary">{filteredItems.length}</strong>{" "}
                of {GALLERY_ITEMS.length} items
              </span>
            </div>
          </div>

          {/* Mobile-Safe Zero-Clip Category Grid */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2"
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
                  className={`inline-flex h-10 items-center justify-center sm:justify-start gap-2 rounded-lg border px-3 sm:px-4 text-xs font-semibold transition-all ${
                    active
                      ? "border-primary bg-primary text-white shadow-sm"
                      : "border-slate-200 bg-white text-slate-700 hover:border-primary/40 hover:text-primary"
                  }`}
                >
                  <span className="truncate">{cat.label}</span>
                  <span
                    className={`font-mono text-[10.5px] px-1.5 py-0.5 rounded ${
                      active
                        ? "bg-white/15 text-gold"
                        : "bg-surface-subtle text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Uniform Crisp Media Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {filteredItems.map((item) => {
              const isVideo = item.type === "video";
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openMedia(item)}
                  className="group card-scholarly text-left flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                    <img
                      src={isVideo ? item.poster : item.src}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
                        item.orientation === "portrait"
                          ? "object-[50%_20%]"
                          : "object-center"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />

                    <span className="absolute top-2.5 left-2.5 rounded-md bg-primary/90 backdrop-blur-sm px-2 py-0.5 text-[10px] font-semibold text-gold border border-white/15">
                      {item.dateLabel ?? item.category}
                    </span>

                    {isVideo ? (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-slate-950 shadow-lg group-hover:scale-110 transition-transform">
                          <Play className="h-5 w-5 fill-current ml-0.5" />
                        </span>
                      </span>
                    ) : (
                      <span className="absolute bottom-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-md bg-white/90 text-primary opacity-95 group-hover:bg-primary group-hover:text-white transition-colors">
                        <ZoomIn className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-1.5">
                    <h3 className="font-heading text-[15px] font-semibold leading-snug text-slate-950 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[11.5px] leading-relaxed text-slate-600 line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CAMPUS VISIT CTA */}
      <section className="bg-surface-subtle py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-primary text-white p-6 sm:p-10 shadow-editorial flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                <MapPin className="h-4 w-4" />
                <span>{INSTITUTE.contact.shortAddress}</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold leading-tight text-white">
                Experience Our{" "}
                <span className="italic text-gold">
                  Offline Classrooms in Person
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-white/80">
                Drop by Subhash Pally (1st Lane), Falakata to meet Siddhartha
                Sir, see our learning environment, and choose the right batch
                for your ward.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <Link
                href="/#admissions"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gold px-6 text-sm font-bold text-slate-950 hover:bg-gold/90 transition-colors"
              >
                <span>Reserve Your Seat</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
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
        <DialogContent className="sm:max-w-4xl rounded-xl p-0 overflow-hidden border border-slate-200 bg-white">
          {activePhoto && activePhotoIndex !== null && (
            <>
              <DialogHeader className="px-5 py-3.5 border-b border-slate-200 bg-surface-subtle text-left pr-12">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-semibold text-gold-deep bg-gold-soft px-2 py-0.5 rounded">
                    {activePhotoIndex + 1} / {filteredPhotos.length}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {activePhoto.dateLabel ?? activePhoto.category}
                  </span>
                </div>
                <DialogTitle className="font-heading text-lg font-semibold text-slate-950 normal-case tracking-normal mt-1">
                  {activePhoto.title}
                </DialogTitle>
                <DialogDescription className="text-xs text-slate-600 mt-0.5">
                  {activePhoto.caption}
                </DialogDescription>
              </DialogHeader>

              <div className="bg-slate-950 flex items-center justify-center max-h-[66vh] overflow-hidden">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[66vh] w-full object-contain"
                />
              </div>

              <div className="px-5 py-3 border-t border-slate-200 bg-white flex items-center justify-between gap-3">
                <p className="hidden sm:block text-[11.5px] text-slate-500">
                  Tip: Use Left / Right arrow keys to browse photos.
                </p>
                <div className="grid grid-cols-2 sm:flex items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => stepPhoto(-1)}
                    className="inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => stepPhoto(1)}
                    className="inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-primary px-3.5 text-xs font-semibold text-white hover:bg-navy-deep transition-colors"
                  >
                    <span>Next Photo</span>
                    <ChevronRight className="h-4 w-4" />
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
        <DialogContent className="sm:max-w-2xl rounded-xl p-0 overflow-hidden border border-slate-200 bg-white">
          {activeVideo && activeVideoIndex !== null && (
            <>
              <DialogHeader className="px-5 py-3.5 border-b border-slate-200 bg-surface-subtle text-left pr-12">
                <DialogTitle className="font-heading text-lg font-semibold text-slate-950 normal-case tracking-normal">
                  {activeVideo.title}
                </DialogTitle>
                <DialogDescription className="text-xs text-slate-600 mt-0.5">
                  {activeVideo.caption}
                </DialogDescription>
              </DialogHeader>

              <div className="bg-slate-950 flex items-center justify-center">
                <video
                  key={activeVideo.id}
                  src={activeVideo.src}
                  poster={activeVideo.poster}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[65vh] w-full object-contain"
                />
              </div>

              <div className="px-5 py-3 border-t border-slate-200 bg-white grid grid-cols-2 gap-2">
                {VIDEO_ITEMS.map((v, idx) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setActiveVideoIndex(idx)}
                    className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                      idx === activeVideoIndex
                        ? "border-primary bg-primary text-white"
                        : "border-slate-300 bg-white text-slate-700 hover:border-primary hover:text-primary"
                    }`}
                  >
                    <Play className="h-3.5 w-3.5 fill-current shrink-0" />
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
