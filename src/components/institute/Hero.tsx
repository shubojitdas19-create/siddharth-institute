"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pause,
  Play,
  ShieldCheck,
} from "lucide-react";
import { INSTITUTE } from "@/data/institute";
import { HERO_PHOTOS } from "@/data/gallery";
import { cn } from "@/lib/utils";

const HERO_SLIDES = [
  {
    item: HERO_PHOTOS[0],
    kicker: "Annual Achievement Award Ceremony",
    headline: "Siddhartha Sir Celebrating Our Trophy & Medal Winners",
    objectPosition: "object-[50%_20%]",
  },
  {
    item: HERO_PHOTOS[1],
    kicker: "Live Offline Spoken English Class",
    headline: "Uniformed Batches Mastering Reading, Grammar & Fluency",
    objectPosition: "object-center",
  },
  {
    item: HERO_PHOTOS[2],
    kicker: "Institute Honour Roll · Falakata",
    headline: "Full Cohort of Meritorious Scholars & Mentors on Stage",
    objectPosition: "object-[50%_25%]",
  },
  {
    item: HERO_PHOTOS[3],
    kicker: "Your Total English Solution",
    headline: "Centre Head Siddhartha Bhuimali Addressing Parents & Students",
    objectPosition: "object-[50%_18%]",
  },
];

const SLIDE_INTERVAL_MS = 4800;

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const currentSlide = HERO_SLIDES[activeIndex];

  const isPaused = isHoverPaused || isUserPaused;

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  function handlePrev() {
    setActiveIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  }

  function handleNext() {
    setActiveIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  }

  return (
    <section className="relative overflow-hidden bg-hero-canvas border-b border-slate-200/90">
      <div className="relative mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
        {/* Main 12-Column Editorial Split */}
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Authority & Clear Value Proposition */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 animate-fade-up">
            {/* Clean Unboxed Institutional Kicker */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-semibold text-gold-deep">
              <span>Subhash Pally, Falakata</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>Est. {INSTITUTE.establishedYear}</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-primary">Govt. Udyam Registered</span>
            </div>

            {/* Dominant Display Headline */}
            <h1 className="font-editorial text-[2.15rem] sm:text-[3rem] xl:text-[3.55rem] font-semibold leading-[1.09] tracking-[-0.02em] text-slate-950">
              Where Falakata Masters{" "}
              <span className="relative inline-block italic text-primary">
                Advance English
                <span
                  aria-hidden="true"
                  className="absolute left-0 -bottom-1 h-[3px] w-full rounded-full bg-gold/85"
                />
              </span>{" "}
              with Confidence.
            </h1>

            {/* Concrete, Parent-Focused Copy */}
            <p className="max-w-xl text-[15px] sm:text-[16.5px] leading-[1.72] text-slate-600">
              Offline, face-to-face English mentorship led by{" "}
              <span className="font-semibold text-slate-900">
                Siddhartha Bhuimali
              </span>{" "}
              (14 years experience). Structured academic batches for{" "}
              <span className="font-medium text-slate-800">Classes 1–12</span>
              —with separate Class 5 English &amp; Bengali Medium batches and
              dedicated Class 11 Semester 1–4 coaching—plus our progressive{" "}
              <span className="font-medium text-slate-800">
                5-Level Spoken English Ladder
              </span>
              .
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#courses"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-white shadow-[0_8px_22px_-8px_rgba(15,43,91,0.55)] hover:bg-navy-deep hover:-translate-y-0.5 transition-all whitespace-nowrap"
              >
                <span>Explore Batches</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#admissions"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 text-sm font-semibold text-primary hover:border-primary hover:bg-surface-subtle transition-colors whitespace-nowrap"
              >
                <span>Book Admission / Demo</span>
              </a>
            </div>

            {/* Clean Typographic Proof Strip */}
            <div className="grid grid-cols-3 gap-3 sm:gap-5 border-t border-slate-200 pt-5 sm:pt-6 max-w-lg">
              <div>
                <p className="font-editorial text-2xl sm:text-[30px] font-bold text-primary tabular-nums leading-none">
                  14+
                </p>
                <p className="mt-1.5 text-[11.5px] sm:text-xs text-slate-600 leading-snug">
                  Years Teaching Experience
                </p>
              </div>
              <div className="border-l border-slate-200 pl-3 sm:pl-5">
                <p className="font-editorial text-2xl sm:text-[30px] font-bold text-primary tabular-nums leading-none">
                  5.0 ★
                </p>
                <p className="mt-1.5 text-[11.5px] sm:text-xs text-slate-600 leading-snug">
                  Google Rating (20+ Reviews)
                </p>
              </div>
              <div className="border-l border-slate-200 pl-3 sm:pl-5">
                <p className="font-editorial text-2xl sm:text-[30px] font-bold text-primary tabular-nums leading-none">
                  100%
                </p>
                <p className="mt-1.5 text-[11.5px] sm:text-xs text-slate-600 leading-snug">
                  Offline In-Person Coaching
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Auto-Sliding Layered Crossfade Showcase (PC & Mobile) */}
          <div
            className="lg:col-span-6 animate-scale-in"
            onMouseEnter={() => setIsHoverPaused(true)}
            onMouseLeave={() => setIsHoverPaused(false)}
          >
            <div className="space-y-3">
              {/* Dominant Main Stage Frame with Smooth Crossfade & Ken Burns Motion */}
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-editorial aspect-[4/3] sm:aspect-[16/11]">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={slide.item.id}
                      aria-hidden={!isActive}
                      className={cn(
                        "absolute inset-0 transition-opacity duration-700 ease-out",
                        isActive
                          ? "opacity-100 z-10"
                          : "opacity-0 z-0 pointer-events-none",
                      )}
                    >
                      <img
                        src={slide.item.src}
                        alt={slide.headline}
                        referrerPolicy="no-referrer"
                        className={cn(
                          "h-full w-full object-cover will-change-transform",
                          slide.objectPosition,
                          isActive && !isPaused ? "animate-ken-burns" : "scale-100",
                        )}
                      />
                    </div>
                  );
                })}

                {/* Top Slide Index + Auto-Play Toggle */}
                <div className="absolute top-3.5 left-4 right-4 z-20 flex items-center justify-between">
                  <span className="rounded-md bg-slate-950/55 backdrop-blur-sm px-2.5 py-1 font-mono text-[11px] font-semibold text-white/95 tabular-nums border border-white/15">
                    0{activeIndex + 1} / 0{HERO_SLIDES.length}
                  </span>

                  <button
                    type="button"
                    onClick={() => setIsUserPaused((p) => !p)}
                    aria-label={isUserPaused ? "Resume slideshow" : "Pause slideshow"}
                    className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-950/55 text-white/90 backdrop-blur-sm border border-white/15 hover:bg-white hover:text-primary transition-colors cursor-pointer"
                  >
                    {isUserPaused ? (
                      <Play className="h-3.5 w-3.5 ml-0.5" />
                    ) : (
                      <Pause className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* Measured High-Contrast Bottom Scrim with Smooth Caption Motion */}
                <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent px-4 sm:px-6 pt-16 pb-4 sm:pb-5 flex items-end justify-between gap-4">
                  <div key={currentSlide.item.id} className="min-w-0 animate-fade-up">
                    <p className="text-[11px] sm:text-xs font-semibold text-gold tracking-wide">
                      {currentSlide.kicker}
                    </p>
                    <p className="mt-0.5 font-editorial text-base sm:text-xl font-semibold text-white leading-snug line-clamp-2">
                      {currentSlide.headline}
                    </p>
                  </div>

                  {/* Prev / Next Controls */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous institute highlight"
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 text-white backdrop-blur-sm border border-white/20 hover:bg-white hover:text-primary transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next institute highlight"
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 text-white backdrop-blur-sm border border-white/20 hover:bg-white hover:text-primary transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Bottom Auto-Advance Progress Line */}
                <div className="absolute inset-x-0 bottom-0 z-30 h-[3px] bg-white/20">
                  <div
                    key={`${activeIndex}-${isPaused ? "paused" : "run"}`}
                    className={cn(
                      "h-full bg-gold",
                      !isPaused ? "animate-hero-progress" : "w-1/3 opacity-70",
                    )}
                  />
                </div>
              </div>

              {/* Clean 4-Thumbnail Selector Strip */}
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View highlight: ${slide.kicker}`}
                      aria-pressed={isActive}
                      className={cn(
                        "relative overflow-hidden rounded-xl aspect-[16/10] bg-slate-100 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                        isActive
                          ? "ring-2 ring-primary ring-offset-2 ring-offset-white opacity-100 scale-[1.01]"
                          : "border border-slate-200 opacity-70 hover:opacity-100",
                      )}
                    >
                      <img
                        src={slide.item.src}
                        alt={slide.kicker}
                        referrerPolicy="no-referrer"
                        className={cn(
                          "h-full w-full object-cover",
                          slide.objectPosition,
                        )}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Subtle Caption & Full Gallery Link */}
              <div className="flex items-center justify-between px-0.5 text-xs text-slate-500">
                <span>Real photographs from our Falakata classrooms &amp; award stage</span>
                <Link
                  href="/gallery"
                  className="font-semibold text-primary hover:underline whitespace-nowrap shrink-0 ml-3"
                >
                  Full Gallery →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Institutional Trust Strip */}
        <div className="mt-10 lg:mt-14 rounded-2xl border border-slate-200 bg-surface-subtle px-5 py-5 sm:px-7 sm:py-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-200 text-primary shadow-xs">
                <BookOpen className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Offline Classroom Mentorship
                </p>
                <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                  Personal copy review &amp; face-to-face attention
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 lg:border-l lg:border-slate-200 lg:pl-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-200 text-gold-deep shadow-xs">
                <ShieldCheck className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Govt. Udyam Registered
                </p>
                <p className="mt-0.5 text-xs font-mono tabular-nums text-slate-600">
                  {INSTITUTE.udyamNumber}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 lg:border-l lg:border-slate-200 lg:pl-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-200 text-primary shadow-xs">
                <Award className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Classes 1–12 &amp; Spoken English
                </p>
                <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                  Class 5 Medium Split &amp; Class 11 Sem 1–4
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 lg:border-l lg:border-slate-200 lg:pl-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-200 text-gold-deep shadow-xs">
                <MapPin className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Falakata, Alipurduar
                </p>
                <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                  Ward No. 10, Subhash Pally (1st Lane), 735211
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
