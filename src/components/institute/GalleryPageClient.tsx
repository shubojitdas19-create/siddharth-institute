"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Camera,
  ClipboardCheck,
  Film,
  LayoutGrid,
  MapPin,
  Mic,
  Play,
  ZoomIn,
} from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  getShowcaseItems,
  SHOWCASE_COLLECTIONS,
  type GalleryCategory,
  type GalleryItem,
  type ShowcaseCollectionId,
} from "@/data/gallery";
import { INSTITUTE } from "@/data/institute";
import { cn } from "@/lib/utils";
import { MotionReveal } from "./MotionReveal";
import { GalleryPhotoModal, GalleryVideoModal } from "./GalleryMediaModals";
import { ShowcaseMediaCard } from "./ShowcaseMediaCard";

type FilterId = "all" | GalleryCategory;

const LOCAL_REELS = GALLERY_ITEMS.filter(
  (item) => item.type === "video" && !item.driveFileId,
);
const ALL_VIDEOS = GALLERY_ITEMS.filter((item) => item.type === "video");

const COLLECTION_ICONS: Record<ShowcaseCollectionId, typeof Mic> = {
  "phonic-fun": Mic,
  "reading-skills": BookOpen,
  "weekly-grammar": ClipboardCheck,
  "csc-olympiad": Award,
};

export function GalleryPageClient() {
  const [selectedCategory, setSelectedCategory] = useState<FilterId>("all");
  const [expandedSections, setExpandedSections] = useState<
    Partial<Record<ShowcaseCollectionId, boolean>>
  >({});
  const [modalPhotos, setModalPhotos] = useState<GalleryItem[]>([]);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [modalVideos, setModalVideos] = useState<GalleryItem[]>([]);
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);

  function toggleSectionExpand(id: ShowcaseCollectionId) {
    setExpandedSections((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const filteredItems =
    selectedCategory === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const filteredPhotos = filteredItems.filter((item) => item.type === "photo");

  function handleSelectCategory(id: FilterId) {
    setSelectedCategory(id);
    setActivePhotoIndex(null);
  }

  function openMedia(item: GalleryItem, scopeItems?: GalleryItem[]) {
    if (item.type === "video") {
      const list = scopeItems
        ? scopeItems.filter((i) => i.type === "video")
        : ALL_VIDEOS;
      const idx = list.findIndex((v) => v.id === item.id);
      setModalVideos(list);
      setActiveVideoIndex(idx >= 0 ? idx : 0);
      return;
    }
    const list = scopeItems
      ? scopeItems.filter((i) => i.type === "photo")
      : filteredPhotos;
    const idx = list.findIndex((p) => p.id === item.id);
    setModalPhotos(list);
    setActivePhotoIndex(idx >= 0 ? idx : 0);
  }

  function stepPhoto(delta: number) {
    if (activePhotoIndex === null || modalPhotos.length === 0) return;
    setActivePhotoIndex(
      (activePhotoIndex + delta + modalPhotos.length) % modalPhotos.length,
    );
  }

  useEffect(() => {
    if (activePhotoIndex === null) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight") {
        setActivePhotoIndex((prev) =>
          prev === null || modalPhotos.length === 0
            ? null
            : (prev + 1) % modalPhotos.length,
        );
      } else if (e.key === "ArrowLeft") {
        setActivePhotoIndex((prev) =>
          prev === null || modalPhotos.length === 0
            ? null
            : (prev - 1 + modalPhotos.length) % modalPhotos.length,
        );
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhotoIndex, modalPhotos.length]);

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
                <span>Campus Photos</span>
              </span>
              <a
                href="#videos"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Film className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                <span>Classroom Videos</span>
              </a>
              <span className="inline-flex items-center rounded-full bg-primary/8 px-3 py-1.5 text-xs font-semibold text-primary">
                100% Real Offline
              </span>
            </div>
          </div>

          {/* Quick Section Jump Links */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {SHOWCASE_COLLECTIONS.map((col) => {
              const Icon = COLLECTION_ICONS[col.id];
              return (
                <a
                  key={col.id}
                  href={`#${col.id}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                  <span>{col.shortLabel}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 1B. DEDICATED SHOWCASE SECTIONS FOR ALL 4 COLLECTIONS */}
      {SHOWCASE_COLLECTIONS.map((col, colIdx) => {
        const Icon = COLLECTION_ICONS[col.id];
        const colItems = getShowcaseItems(col.id);
        const isSubtle = colIdx % 2 === 0;
        const isOlympiad = col.id === "csc-olympiad";
        const isExpanded = Boolean(expandedSections[col.id]);
        const slideBase =
          colItems.length <= 2 ? [...colItems, ...colItems] : colItems;

        return (
          <MotionReveal key={col.id}>
            <section
              id={col.id}
              className={cn(
                "overflow-x-clip border-b border-slate-200 section-padding-compact",
                isSubtle ? "bg-surface-subtle" : "bg-white",
              )}
            >
              <div className="site-container space-y-5">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {col.eyebrow} · {col.highlightBadge}
                      </span>
                    </div>
                    <h2 className="font-heading text-2xl font-semibold text-slate-950 sm:text-3xl">
                      {col.title}
                    </h2>
                    <p className="max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {col.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleSectionExpand(col.id)}
                    className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-primary shadow-2xs transition-colors hover:border-primary hover:bg-primary hover:text-white sm:self-auto"
                  >
                    {isExpanded ? (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>Auto-Slide View</span>
                      </>
                    ) : (
                      <>
                        <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View All</span>
                      </>
                    )}
                  </button>
                </div>

                {isExpanded ? (
                  <div
                    className={cn(
                      "animate-panel-enter grid gap-4",
                      colItems.length === 2
                        ? "grid-cols-1 sm:grid-cols-2"
                        : isOlympiad
                          ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
                          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
                    )}
                  >
                    {colItems.map((item) => (
                      <ShowcaseMediaCard
                        key={item.id}
                        item={item}
                        onClick={() => openMedia(item, colItems)}
                        aspectClass={isOlympiad ? "aspect-[3/4]" : "aspect-[16/10]"}
                        showFooterCaption
                      />
                    ))}
                  </div>
                ) : (
                  <div className="w-full overflow-hidden py-1 sm:[mask-image:linear-gradient(to_right,transparent_0,_black_36px,_black_calc(100%-36px),transparent_100%)]">
                    <div className="animate-section-marquee items-stretch gap-4 pr-4">
                      {slideBase.map((item, idx) => (
                        <div
                          key={`${col.id}-a-${idx}-${item.id}`}
                          className={cn(
                            "shrink-0",
                            isOlympiad
                              ? "w-[220px] sm:w-[240px]"
                              : "w-[260px] sm:w-[300px]",
                          )}
                        >
                          <ShowcaseMediaCard
                            item={item}
                            onClick={() => openMedia(item, colItems)}
                            aspectClass={
                              isOlympiad ? "aspect-[3/4]" : "aspect-[16/10]"
                            }
                            showFooterCaption
                          />
                        </div>
                      ))}
                      {slideBase.map((item, idx) => (
                        <div
                          key={`${col.id}-b-${idx}-${item.id}`}
                          aria-hidden="true"
                          className={cn(
                            "shrink-0",
                            isOlympiad
                              ? "w-[220px] sm:w-[240px]"
                              : "w-[260px] sm:w-[300px]",
                          )}
                        >
                          <ShowcaseMediaCard
                            item={item}
                            onClick={() => openMedia(item, colItems)}
                            aspectClass={
                              isOlympiad ? "aspect-[3/4]" : "aspect-[16/10]"
                            }
                            showFooterCaption
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          </MotionReveal>
        );
      })}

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
                <span>Featured Campus Reels</span>
              </div>
              <h2 className="font-heading text-2xl font-semibold text-slate-950 sm:text-3xl">
                Watch Our{" "}
                <span className="italic text-primary">
                  Offline Campus Reels
                </span>
              </h2>
            </div>
            <p className="text-xs text-slate-600 sm:text-sm">
              Tap a reel to play with audio.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
            {LOCAL_REELS.map((video) => (
              <ShowcaseMediaCard
                key={video.id}
                item={video}
                onClick={() => openMedia(video, LOCAL_REELS)}
                aspectClass="aspect-[16/9]"
                showFooterCaption
              />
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
              Filter by category
            </p>
          </div>

          {/* Responsive Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap gap-2"
          >
            {GALLERY_CATEGORIES.map((cat) => {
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

      {/* SHARED PHOTO & VIDEO MODALS */}
      <GalleryPhotoModal
        photos={modalPhotos}
        activeIndex={activePhotoIndex}
        onClose={() => setActivePhotoIndex(null)}
        onStep={stepPhoto}
      />

      <GalleryVideoModal
        videos={modalVideos}
        activeIndex={activeVideoIndex}
        onClose={() => setActiveVideoIndex(null)}
        onSelectIndex={setActiveVideoIndex}
      />
    </div>
  );
}
