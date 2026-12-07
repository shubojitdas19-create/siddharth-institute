"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  ClipboardCheck,
  Mic,
  Pause,
  Play,
} from "lucide-react";
import { MIXED_CLASSROOM_STREAM, type GalleryItem } from "@/data/gallery";
import { cn } from "@/lib/utils";
import { GalleryPhotoModal, GalleryVideoModal } from "./GalleryMediaModals";
import { ShowcaseMediaCard } from "./ShowcaseMediaCard";

const STREAM_VIDEOS = MIXED_CLASSROOM_STREAM.filter((i) => i.type === "video");
const STREAM_PHOTOS = MIXED_CLASSROOM_STREAM.filter((i) => i.type === "photo");

const REVERSE_STREAM = [
  ...MIXED_CLASSROOM_STREAM.slice(Math.ceil(MIXED_CLASSROOM_STREAM.length / 2)),
  ...MIXED_CLASSROOM_STREAM.slice(0, Math.ceil(MIXED_CLASSROOM_STREAM.length / 2)),
];

const CLASSROOM_PILLARS = [
  {
    title: "Phonic Fun",
    sub: "Early spoken confidence",
    icon: Mic,
  },
  {
    title: "Reading Skills",
    sub: "Pronunciation & poise",
    icon: BookOpen,
  },
  {
    title: "Grammar Tests",
    sub: "Weekly written mastery",
    icon: ClipboardCheck,
  },
  {
    title: "CSC Olympiad",
    sub: "International exposure",
    icon: Award,
  },
] as const;

export function ClassroomInAction() {
  const [isPaused, setIsPaused] = useState(false);
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  function handleOpenItem(item: GalleryItem) {
    if (item.type === "video") {
      const idx = STREAM_VIDEOS.findIndex((v) => v.id === item.id);
      setActiveVideoIndex(idx >= 0 ? idx : 0);
      return;
    }
    const idx = STREAM_PHOTOS.findIndex((p) => p.id === item.id);
    setActivePhotoIndex(idx >= 0 ? idx : 0);
  }

  return (
    <section
      id="what-we-do"
      className="relative overflow-x-clip border-b border-slate-200 bg-gradient-to-b from-surface-subtle via-white to-surface-subtle/70 section-padding-compact"
    >
      {/* Subtle Ambient Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-gold/6 blur-3xl"
      />

      <div className="site-container relative space-y-6">
        {/* Editorial 2-Column Intro + 4-Pillar Matrix */}
        <div className="grid items-end gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <div className="space-y-3">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-deep">
              <span className="h-[2px] w-5 shrink-0 rounded-full bg-gold" />
              <span>Life at Siddhartha Institute</span>
            </p>
            <h2 className="font-heading text-2xl font-semibold leading-[1.12] text-slate-950 sm:text-3xl lg:text-[2.4rem]">
              Real Classrooms.{" "}
              <span className="italic text-primary">Real Confidence.</span>
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15.5px]">
              Step inside our Subhash Pally batches—watch young learners master
              phonics, read aloud with poise, tackle weekly grammar tests, and
              compete in the CSC Olympiad International exam.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                href="/gallery"
                className="inline-flex h-10.5 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-xs font-semibold text-white shadow-[0_10px_24px_-8px_rgba(15,43,91,0.5)] transition-all hover:-translate-y-0.5 hover:bg-navy-deep sm:h-11 sm:text-sm"
              >
                <span>Explore Full Gallery</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-pressed={isPaused}
                className="inline-flex h-10.5 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-primary hover:text-primary sm:h-11"
              >
                {isPaused ? (
                  <>
                    <Play
                      className="h-3.5 w-3.5 fill-current text-primary"
                      aria-hidden="true"
                    />
                    <span>Resume</span>
                  </>
                ) : (
                  <>
                    <Pause
                      className="h-3.5 w-3.5 text-primary"
                      aria-hidden="true"
                    />
                    <span>Pause</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 4-Pillar Bento Summary (Zero Counts) */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            {CLASSROOM_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200/90 bg-white p-3 shadow-2xs sm:p-3.5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/8 text-primary">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-[13px] font-semibold leading-tight text-slate-950 sm:text-sm">
                      {pillar.title}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-slate-500 sm:text-xs">
                      {pillar.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dual-Stream Opposing Showcase Carousel */}
      <div className="mt-6 space-y-4 sm:mt-8 sm:space-y-5">
        {/* Row 1: Gliding Left (All devices) */}
        <div className="w-full overflow-hidden py-1 sm:[mask-image:linear-gradient(to_right,transparent_0,_black_72px,_black_calc(100%-72px),transparent_100%)] lg:[mask-image:linear-gradient(to_right,transparent_0,_black_120px,_black_calc(100%-120px),transparent_100%)]">
          <div
            className={cn(
              "animate-showcase-marquee items-stretch gap-3.5 pr-3.5 sm:gap-5 sm:pr-5",
              isPaused && "is-paused",
            )}
          >
            {MIXED_CLASSROOM_STREAM.map((item) => (
              <div
                key={`row1-a-${item.id}`}
                className="w-[248px] shrink-0 sm:w-[300px] lg:w-[325px]"
              >
                <ShowcaseMediaCard
                  item={item}
                  onClick={() => handleOpenItem(item)}
                  aspectClass="aspect-[16/10]"
                />
              </div>
            ))}
            {MIXED_CLASSROOM_STREAM.map((item) => (
              <div
                key={`row1-b-${item.id}`}
                aria-hidden="true"
                className="w-[248px] shrink-0 sm:w-[300px] lg:w-[325px]"
              >
                <ShowcaseMediaCard
                  item={item}
                  onClick={() => handleOpenItem(item)}
                  aspectClass="aspect-[16/10]"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Gliding Right (Tablet & Desktop for rich opposing motion) */}
        <div className="hidden w-full overflow-hidden py-1 sm:block sm:[mask-image:linear-gradient(to_right,transparent_0,_black_72px,_black_calc(100%-72px),transparent_100%)] lg:[mask-image:linear-gradient(to_right,transparent_0,_black_120px,_black_calc(100%-120px),transparent_100%)]">
          <div
            className={cn(
              "animate-showcase-marquee-reverse items-stretch gap-5 pr-5",
              isPaused && "is-paused",
            )}
          >
            {REVERSE_STREAM.map((item) => (
              <div
                key={`row2-a-${item.id}`}
                className="w-[300px] shrink-0 lg:w-[325px]"
              >
                <ShowcaseMediaCard
                  item={item}
                  onClick={() => handleOpenItem(item)}
                  aspectClass="aspect-[16/10]"
                />
              </div>
            ))}
            {REVERSE_STREAM.map((item) => (
              <div
                key={`row2-b-${item.id}`}
                aria-hidden="true"
                className="w-[300px] shrink-0 lg:w-[325px]"
              >
                <ShowcaseMediaCard
                  item={item}
                  onClick={() => handleOpenItem(item)}
                  aspectClass="aspect-[16/10]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* On-Demand Modals (Zero Drive Network Load Until Clicked) */}
      <GalleryVideoModal
        videos={STREAM_VIDEOS}
        activeIndex={activeVideoIndex}
        onClose={() => setActiveVideoIndex(null)}
        onSelectIndex={setActiveVideoIndex}
      />
      <GalleryPhotoModal
        photos={STREAM_PHOTOS}
        activeIndex={activePhotoIndex}
        onClose={() => setActivePhotoIndex(null)}
        onStep={(delta) =>
          setActivePhotoIndex((prev) =>
            prev === null || STREAM_PHOTOS.length === 0
              ? null
              : (prev + delta + STREAM_PHOTOS.length) % STREAM_PHOTOS.length,
          )
        }
      />
    </section>
  );
}
