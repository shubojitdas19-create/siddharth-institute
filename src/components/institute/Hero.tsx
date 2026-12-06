"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { DIRECTOR_PROFILE } from "@/data/institute";
import { HERO_PHOTOS } from "@/data/gallery";
import { cn } from "@/lib/utils";

const HERO_SLIDES = [
  {
    item: HERO_PHOTOS[1],
    kicker: "Spoken English class",
    title: "Reading and comprehension",
    objectPosition: "object-center",
  },
  {
    item: HERO_PHOTOS[0],
    kicker: "Annual Achievement Awards",
    title: "Celebrating student achievement",
    objectPosition: "object-[50%_20%]",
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
  const currentSlide = HERO_SLIDES[activeIndex];

  function showPrevious() {
    setActiveIndex((index) =>
      index === 0 ? HERO_SLIDES.length - 1 : index - 1,
    );
  }

  function showNext() {
    setActiveIndex((index) => (index + 1) % HERO_SLIDES.length);
  }

  return (
    <section className="overflow-hidden border-b border-slate-200 bg-hero-canvas">
      <div className="site-container py-6 sm:section-padding-hero">
        <div className="grid items-center gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 xl:gap-16">
          <div className="flex flex-col items-start gap-4 sm:gap-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-deep sm:text-[13px]">
              Offline English · Falakata
            </p>

            <div className="flex flex-col gap-3 sm:gap-4">
              <h1 className="max-w-none font-editorial text-[2rem] font-semibold leading-[1.06] tracking-[-0.035em] text-slate-950 text-balance min-[360px]:text-[2.45rem] sm:text-5xl xl:text-[3.75rem]">
                Learn English with confidence.
              </h1>
              <p className="max-w-xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
                Academic English for Classes 1–12, plus five Spoken English levels led by <span className="font-semibold text-slate-900">Siddhartha Bhuimali</span>.
              </p>
            </div>

            <div className="grid w-full max-w-[35rem] grid-cols-1 gap-2 min-[360px]:grid-cols-2 sm:gap-3">
              <a
                href="#courses"
                className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-[0_8px_22px_-8px_rgba(15,43,91,0.45)] transition-all hover:-translate-y-0.5 hover:bg-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:px-5"
              >
                Explore batches
                <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              </a>
              <a
                href="#admissions"
                className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:px-5"
              >
                Admission enquiry
              </a>
            </div>

            <div className="flex w-full max-w-[35rem] flex-wrap items-center gap-x-3 gap-y-2 border-t border-slate-200 pt-4 text-sm leading-relaxed sm:gap-x-5 sm:pt-5">
              <p>
                <span className="font-semibold text-primary">{DIRECTOR_PROFILE.experienceYears}+</span> years teaching
              </p>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <p className="font-semibold text-primary">Classes 1–12</p>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <p className="font-semibold text-primary">5 Spoken English levels</p>
            </div>
          </div>

          <div className="min-w-0">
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
                sizes="(min-width: 1024px) 58vw, 100vw"
                loading={activeIndex === 0 ? "eager" : "lazy"}
                className={cn("object-cover", currentSlide.objectPosition)}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/10" />

              <span
                aria-live="polite"
                className="absolute left-4 top-4 rounded-full border border-white/20 bg-slate-950/45 px-3 py-1.5 font-mono text-[11px] font-medium text-white backdrop-blur-sm"
              >
                {String(activeIndex + 1).padStart(2, "0")} / {String(HERO_SLIDES.length).padStart(2, "0")}
              </span>

              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5">
                <div className="min-w-0 text-white">
                  <p className="text-xs font-semibold tracking-wide text-gold sm:text-sm">
                    {currentSlide.kicker}
                  </p>
                  <p className="mt-1 line-clamp-2 font-editorial text-lg font-semibold leading-snug sm:text-xl">
                    {currentSlide.title}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Previous institute photo"
                    className="inline-flex size-11 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <ChevronLeft aria-hidden="true" className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next institute photo"
                    className="inline-flex size-11 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <ChevronRight aria-hidden="true" className="size-5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-3">
              <div aria-label="Choose a photo" className="flex items-center gap-1.5" role="group">
                {HERO_SLIDES.map((slide, index) => (
                  <button
                    key={slide.item.id}
                    type="button"
                    aria-label={`Show photo ${index + 1}: ${slide.kicker}`}
                    aria-pressed={activeIndex === index}
                    onClick={() => setActiveIndex(index)}
                    className={cn(
                      "flex size-8 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                      activeIndex === index ? "bg-primary/10" : "hover:bg-slate-100",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-2 w-2 rounded-full transition-colors",
                        activeIndex === index ? "bg-primary" : "bg-slate-300",
                      )}
                    />
                  </button>
                ))}
              </div>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:text-sm"
              >
                See the full gallery
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
