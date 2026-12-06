"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Star,
} from "lucide-react";
import { DIRECTOR_PROFILE, INSTITUTE } from "@/data/institute";
import { HERO_PHOTOS } from "@/data/gallery";
import { cn } from "@/lib/utils";

const HERO_SLIDES = [
  {
    item: HERO_PHOTOS[0],
    kicker: "Annual Achievement Awards",
    title: "Celebrating student achievement",
    objectPosition: "object-[50%_20%]",
  },
  {
    item: HERO_PHOTOS[1],
    kicker: "Spoken English class",
    title: "Reading and comprehension",
    objectPosition: "object-center",
  },
  {
    item: HERO_PHOTOS[2],
    kicker: "Student achievement",
    title: "Students and mentors on stage",
    objectPosition: "object-[50%_25%]",
  },
  {
    item: HERO_PHOTOS[3],
    kicker: "Siddhartha Bhuimali",
    title: "Speaking at the annual awards",
    objectPosition: "object-[50%_18%]",
  },
];

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const currentSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % HERO_SLIDES.length);
    }, 4800);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  function showPrevious() {
    setActiveIndex((index) =>
      index === 0 ? HERO_SLIDES.length - 1 : index - 1,
    );
  }

  function showNext() {
    setActiveIndex((index) => (index + 1) % HERO_SLIDES.length);
  }

  return (
    <section className="relative overflow-x-clip border-b border-slate-200 bg-hero-canvas">
      {/* Subtle Light-First Ambient Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary/5 blur-3xl"
      />

      <div className="site-container relative py-6 sm:section-padding-hero">
        <div className="grid items-center gap-7 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 xl:gap-16">
          {/* Left Column: Prominent Institute Identity & Value Proposition */}
          <div className="animate-gentle-rise flex flex-col items-start gap-4 sm:gap-5">
            <div className="flex flex-col gap-3">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-deep sm:text-xs">
                <span className="h-[2px] w-4 rounded-full bg-gold" />
                <span>Est. {INSTITUTE.establishedYear} · Subhash Pally, Falakata</span>
              </p>
              <h1 className="max-w-none font-editorial text-[2.15rem] font-semibold leading-[1.06] tracking-[-0.035em] text-slate-950 text-balance min-[360px]:text-[2.45rem] sm:text-5xl xl:text-[3.55rem]">
                Siddhartha Institute{" "}
                <span className="italic text-primary">for English</span>
              </h1>
              <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                <span className="rounded-md border border-gold/45 bg-gold-soft px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-deep">
                  {INSTITUTE.brandSubtitle}
                </span>
                <span className="font-heading text-base font-semibold text-slate-800 sm:text-lg">
                  Learn English with confidence.
                </span>
              </div>
              <p className="max-w-xl text-[14.5px] leading-relaxed text-slate-600 sm:text-base">
                Academic English for Classes 1–12 and our 5-Level Spoken
                English Ladder, mentored offline by{" "}
                <span className="font-semibold text-slate-900">
                  {DIRECTOR_PROFILE.name}
                </span>
                .
              </p>
            </div>

            <div className="grid w-full max-w-[34rem] grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:gap-3">
              <a
                href="#courses"
                className="group inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-[0_10px_24px_-8px_rgba(15,43,91,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:px-5"
              >
                <span>Explore batches</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#admissions"
                className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:px-5"
              >
                Admission enquiry
              </a>
            </div>

            {/* Trust & Proof Strip */}
            <div className="flex w-full max-w-[34rem] flex-wrap items-center gap-x-3.5 gap-y-2 border-t border-slate-200 pt-4 text-xs font-medium text-slate-600 sm:gap-x-5 sm:pt-5 sm:text-sm">
              <p>
                <span className="font-bold text-primary">
                  {DIRECTOR_PROFILE.experienceYears}+
                </span>{" "}
                years teaching
              </p>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <p className="font-semibold text-primary">
                Est. {INSTITUTE.establishedYear}
              </p>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-primary">
                <ShieldCheck
                  className="size-3.5 text-gold-deep"
                  aria-hidden="true"
                />
                <span>{INSTITUTE.isoStandard} Certified</span>
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <p className="inline-flex items-center gap-1 font-semibold text-primary">
                <Star
                  className="size-3.5 fill-gold text-gold"
                  aria-hidden="true"
                />
                <span>{INSTITUTE.googleRating} Google Rated</span>
              </p>
            </div>
          </div>

          {/* Right Column: Auto-Advancing Photo Showcase with Ken Burns & Progress */}
          <div
            className="animate-gentle-scale min-w-0"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div
              aria-label="Institute photo highlights"
              aria-roledescription="carousel"
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-editorial sm:aspect-[16/10]"
              role="group"
            >
              <Image
                key={currentSlide.item.id}
                src={currentSlide.item.src}
                alt={currentSlide.item.caption}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                priority={activeIndex === 0}
                fetchPriority={activeIndex === 0 ? "high" : "auto"}
                decoding="async"
                className={cn(
                  "animate-ken-burns object-cover",
                  currentSlide.objectPosition,
                )}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-slate-950/15" />

              {/* Top Badges */}
              <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
                <span
                  aria-live="polite"
                  className="rounded-full border border-white/20 bg-slate-950/50 px-3 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-sm"
                >
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(HERO_SLIDES.length).padStart(2, "0")}
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/50 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  <ShieldCheck
                    className="size-3.5 text-gold"
                    aria-hidden="true"
                  />
                  <span>{INSTITUTE.isoStandard} · Udyam</span>
                </span>
              </div>

              {/* Bottom Caption & Controls */}
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5">
                <div className="min-w-0 text-white">
                  <p className="text-xs font-semibold tracking-wide text-gold sm:text-sm">
                    {currentSlide.kicker}
                  </p>
                  <p className="mt-0.5 line-clamp-2 font-editorial text-lg font-semibold leading-snug sm:text-xl">
                    {currentSlide.title}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Previous institute photo"
                    className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-sm transition-all hover:scale-105 hover:bg-white hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:size-11"
                  >
                    <ChevronLeft aria-hidden="true" className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next institute photo"
                    className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-sm transition-all hover:scale-105 hover:bg-white hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:size-11"
                  >
                    <ChevronRight aria-hidden="true" className="size-5" />
                  </button>
                </div>
              </div>

              {/* Sleek Auto-Advance Progress Bar */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1 bg-white/15"
              >
                <div
                  key={`${activeIndex}-${isPaused ? "paused" : "running"}`}
                  className={cn(
                    "h-full bg-gold",
                    isPaused ? "w-1/2" : "animate-hero-progress",
                  )}
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-3">
              <div
                aria-label="Choose a photo"
                className="flex items-center gap-1.5"
                role="group"
              >
                {HERO_SLIDES.map((slide, index) => (
                  <button
                    key={slide.item.id}
                    type="button"
                    aria-label={`Show photo ${index + 1}: ${slide.kicker}`}
                    aria-pressed={activeIndex === index}
                    onClick={() => setActiveIndex(index)}
                    className={cn(
                      "flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                      activeIndex === index
                        ? "bg-primary/10"
                        : "hover:bg-slate-100",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-2 rounded-full transition-all duration-300",
                        activeIndex === index
                          ? "w-4 bg-primary"
                          : "w-2 bg-slate-300",
                      )}
                    />
                  </button>
                ))}
              </div>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:text-sm"
              >
                <span>See the full gallery</span>
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
