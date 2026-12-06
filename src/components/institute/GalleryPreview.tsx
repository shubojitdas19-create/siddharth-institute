"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Play, Video, ZoomIn } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/gallery";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const byId = (id: string) => GALLERY_ITEMS.find((item) => item.id === id)!;

const TABS = [
  {
    id: "highlights",
    label: "Highlights",
    items: [
      byId("video-classroom-live-session"),
      byId("photo-award-grand-group"),
      byId("photo-spoken-reading-board"),
      byId("photo-writing-practice"),
      byId("photo-award-sir-winners"),
    ],
  },
  {
    id: "classrooms",
    label: "Classrooms",
    items: [
      byId("photo-classroom-mentor"),
      byId("video-classroom-growth-reel"),
      byId("photo-spoken-reading-board"),
      byId("photo-writing-practice"),
      byId("video-classroom-live-session"),
    ],
  },
  {
    id: "awards",
    label: "Awards",
    items: [
      byId("photo-award-grand-group"),
      byId("photo-award-sir-winners"),
      byId("photo-director-stage-speech"),
      byId("photo-award-outdoor-group"),
      byId("photo-award-senior-student-2"),
    ],
  },
] as const;

type TabId = (typeof TABS)[number]["id"];

const PHOTO_COUNT = GALLERY_ITEMS.filter((i) => i.type === "photo").length;
const VIDEO_COUNT = GALLERY_ITEMS.filter((i) => i.type === "video").length;

function tileSrc(item: GalleryItem) {
  return item.type === "video" ? (item.poster ?? item.src) : item.src;
}

interface TileProps {
  item: GalleryItem;
  index: number;
  isLead: boolean;
  isVisible: boolean;
  onOpen: () => void;
}

function GalleryTile({ item, index, isLead, isVisible, onOpen }: TileProps) {
  const isVideo = item.type === "video";

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${isVideo ? "Play video" : "View photo"}: ${item.title}`}
      style={{ animationDelay: `${index * 90}ms` }}
      className={cn(
        "group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-slate-900 text-left shadow-xs transition-shadow duration-300 hover:shadow-editorial focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:rounded-2xl",
        isLead
          ? "col-span-2 aspect-[16/10] sm:aspect-[16/8] lg:row-span-2 lg:aspect-auto"
          : "aspect-square sm:aspect-[4/3] lg:aspect-auto",
        isVisible ? "animate-fade-up" : "opacity-0",
      )}
    >
      <img
        src={tileSrc(item)}
        alt=""
        referrerPolicy="no-referrer"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.07]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-slate-950/10 transition-opacity duration-300 group-hover:from-slate-950/92"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/10 transition-shadow duration-300 group-hover:ring-2 group-hover:ring-gold/70"
      />

      {isVideo && (
        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-slate-950/65 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md sm:left-3 sm:top-3">
          <Video className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
          Video
        </span>
      )}

      {isVideo ? (
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="relative flex items-center justify-center">
            <span
              aria-hidden="true"
              className="animate-pulse-ring absolute inset-0 rounded-full bg-white/50"
            />
            <span
              className={cn(
                "relative flex items-center justify-center rounded-full bg-white/95 text-primary shadow-[0_12px_30px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:scale-110",
                isLead ? "h-14 w-14 sm:h-16 sm:w-16" : "h-10 w-10 sm:h-12 sm:w-12",
              )}
            >
              <Play
                className={cn(
                  "ml-0.5 fill-primary",
                  isLead ? "h-5 w-5 sm:h-6 sm:w-6" : "h-4 w-4 sm:h-5 sm:w-5",
                )}
                aria-hidden="true"
              />
            </span>
          </span>
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="absolute right-2.5 top-2.5 hidden h-9 w-9 translate-y-1 items-center justify-center rounded-full bg-white/90 text-primary opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:flex"
        >
          <ZoomIn className="h-4 w-4" />
        </span>
      )}

      <div
        className={cn(
          "absolute inset-x-0 bottom-0 transition-transform duration-300 group-hover:-translate-y-0.5",
          isLead ? "p-4 sm:p-6" : "p-2.5 sm:p-4",
        )}
      >
        <p
          className={cn(
            "truncate text-[11px] font-semibold uppercase tracking-wider text-gold",
            !isLead && "hidden sm:block",
          )}
        >
          {item.dateLabel}
        </p>
        <p
          className={cn(
            "text-balance font-semibold leading-snug text-white",
            isLead
              ? "mt-0.5 font-heading text-lg sm:text-2xl"
              : "line-clamp-3 text-xs sm:mt-0.5 sm:line-clamp-2 sm:text-sm",
          )}
        >
          {item.title}
        </p>
        {isLead && (
          <p className="mt-1.5 hidden max-w-md text-sm leading-relaxed text-white/80 sm:line-clamp-2 sm:block">
            {item.caption}
          </p>
        )}
      </div>
    </button>
  );
}

export function GalleryPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [tabId, setTabId] = useState<TabId>("highlights");
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const tab = TABS.find((t) => t.id === tabId) ?? TABS[0];
  const items = tab.items;
  const activeItem = activeIdx !== null ? items[activeIdx] : null;

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function step(dir: -1 | 1) {
    if (activeIdx === null) return;
    setActiveIdx((activeIdx + dir + items.length) % items.length);
  }

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="overflow-x-clip border-b border-slate-200 bg-surface-subtle py-8 sm:py-10 lg:py-12"
    >
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div className="max-w-2xl space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
              <span className="h-[2px] w-5 shrink-0 rounded-full bg-gold" />
              <span>Inside Subhash Pally Campus</span>
            </div>
            <h2 className="font-heading text-2xl font-semibold leading-[1.12] text-balance text-slate-950 sm:text-3xl lg:text-[2.25rem]">
              Real Classrooms,{" "}
              <span className="italic text-primary">Real Discipline</span>
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              Uniformed offline batches reading, writing and celebrating
              together in Falakata.
            </p>
          </div>
          <Link
            href="/gallery"
            className="hidden h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(15,43,91,0.5)] transition-colors hover:bg-navy-deep sm:inline-flex"
          >
            <span>Explore Full Gallery</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 sm:mt-6">
          <div
            role="group"
            aria-label="Filter gallery"
            className="grid w-full grid-cols-3 gap-1 rounded-full border border-slate-200 bg-white p-1 sm:flex sm:w-auto sm:gap-1.5"
          >
            {TABS.map((t) => {
              const isActive = t.id === tabId;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setTabId(t.id)}
                  className={cn(
                    "h-10 cursor-pointer rounded-full px-2 text-sm font-semibold transition-colors sm:h-9 sm:px-5",
                    isActive
                      ? "bg-primary text-white shadow-sm"
                      : "text-slate-600 hover:bg-surface-subtle hover:text-primary",
                  )}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
          <p className="hidden text-sm text-slate-500 sm:block">
            <span className="font-semibold text-slate-900">{PHOTO_COUNT}</span>{" "}
            photos
            <span className="mx-2 text-slate-300" aria-hidden="true">
              |
            </span>
            <span className="font-semibold text-slate-900">{VIDEO_COUNT}</span>{" "}
            videos
          </p>
        </div>

        <div
          key={tabId}
          className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4 lg:auto-rows-[190px] xl:auto-rows-[220px]"
        >
          {items.map((item, idx) => (
            <GalleryTile
              key={item.id}
              item={item}
              index={idx}
              isLead={idx === 0}
              isVisible={isVisible}
              onOpen={() => setActiveIdx(idx)}
            />
          ))}
        </div>

        <Link
          href="/gallery"
          className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(15,43,91,0.5)] transition-colors hover:bg-navy-deep sm:hidden"
        >
          <span>View all {GALLERY_ITEMS.length} photos &amp; videos</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <Dialog
        open={Boolean(activeItem)}
        onOpenChange={(open) => {
          if (!open) setActiveIdx(null);
        }}
      >
        <DialogContent
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") step(-1);
            if (e.key === "ArrowRight") step(1);
          }}
          className="flex max-h-[92vh] w-[94vw] max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-0"
        >
          {activeItem && (
            <>
              <DialogHeader className="shrink-0 border-b border-slate-200 bg-surface-subtle px-5 py-4 text-left">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-deep">
                  {activeItem.dateLabel} · {(activeIdx ?? 0) + 1} / {items.length}
                </p>
                <DialogTitle className="pr-8 font-heading text-lg font-semibold normal-case tracking-normal text-slate-950 sm:text-xl">
                  {activeItem.title}
                </DialogTitle>
                <DialogDescription className="hidden text-xs leading-relaxed text-slate-600 sm:block">
                  {activeItem.caption}
                </DialogDescription>
              </DialogHeader>

              <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-slate-950 p-3 sm:p-5">
                {activeItem.type === "video" ? (
                  <video
                    key={activeItem.id}
                    src={activeItem.src}
                    poster={activeItem.poster}
                    controls
                    playsInline
                    autoPlay
                    className="max-h-[48vh] w-auto max-w-full rounded-lg object-contain sm:max-h-[56vh]"
                  />
                ) : (
                  <img
                    src={activeItem.src}
                    alt={activeItem.title}
                    referrerPolicy="no-referrer"
                    className="max-h-[48vh] w-auto max-w-full rounded-lg object-contain sm:max-h-[56vh]"
                  />
                )}
              </div>

              <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition-colors hover:border-primary hover:text-primary"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition-colors hover:border-primary hover:text-primary"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
                >
                  <span>All {GALLERY_ITEMS.length}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
