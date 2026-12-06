"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Headphones,
  MessageSquare,
  Mic,
  Pause,
  PenTool,
  Play,
  Sparkles,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface MethodStoryboardPillar {
  id: string;
  step: string;
  shortTitle: string;
  title: string;
  tagline: string;
  illustration: string;
  illustrationAlt: string;
  storyboardLabel: string;
  visualType: "lsrw" | "notebook" | "stage" | "progress";
}

const METHOD_PILLARS: MethodStoryboardPillar[] = [
  {
    id: "lsrw-mastery",
    step: "01",
    shortTitle: "LSRW Fluency",
    title: "Complete LSRW Language Architecture",
    tagline:
      "Listening, Reading, Writing & Speaking trained together in one weekly loop.",
    illustration: "/illustrations/pillar-lsrw.jpg",
    illustrationAlt:
      "Visual storyboard showing the four connected English skills: listening, reading, writing, and confident speaking",
    storyboardLabel: "Visual Storyboard · 4-Skill Loop",
    visualType: "lsrw",
  },
  {
    id: "personal-review",
    step: "02",
    shortTitle: "Copy Mentorship",
    title: "Line-by-Line Personal Copy Review",
    tagline:
      "Every messy draft is guided face-to-face into crisp, high-scoring sentences.",
    illustration: "/illustrations/pillar-copy.jpg",
    illustrationAlt:
      "Visual storyboard of a mentor guiding a student side-by-side as rough notebook lines transform into structured golden sentences",
    storyboardLabel: "Visual Storyboard · Mentorship Desk",
    visualType: "notebook",
  },
  {
    id: "stage-confidence",
    step: "03",
    shortTitle: "Stage Speaking",
    title: "Fearless Speaking & Activity Labs",
    tagline:
      "Interactive Role-Play, Story Telling, Speech Delivery & Word Building.",
    illustration: "/illustrations/pillar-stage.jpg",
    illustrationAlt:
      "Visual storyboard of a poised young student speaking into a microphone on stage with radiating soundwaves and open book wings",
    storyboardLabel: "Visual Storyboard · Speaking Stage",
    visualType: "stage",
  },
  {
    id: "parent-progress",
    step: "04",
    shortTitle: "Parent Sync",
    title: "Measurable Growth & Annual Awards",
    tagline:
      "Weekly evaluations, transparent parent meetings, and stage recognition.",
    illustration: "/illustrations/pillar-progress.jpg",
    illustrationAlt:
      "Visual storyboard of a parent and educator tracking a student's ascending milestone curve rising toward a golden trophy",
    storyboardLabel: "Visual Storyboard · Growth Curve",
    visualType: "progress",
  },
];

const LSRW_NODES = [
  { label: "Listen", sub: "Clear sounds & tone", pct: 95, icon: Headphones },
  { label: "Read", sub: "Deep comprehension", pct: 96, icon: BookOpen },
  { label: "Write", sub: "Structured grammar", pct: 98, icon: PenTool },
  { label: "Speak", sub: "Natural fluency", pct: 94, icon: Mic },
];

const STAGE_LABS = [
  { label: "Role-Play", sub: "Real dialogues" },
  { label: "Story Telling", sub: "Expressive flow" },
  { label: "Speech Delivery", sub: "Stage & mic poise" },
  { label: "Word Building", sub: "Active vocabulary" },
];

const GROWTH_STAGES = [
  { step: "01", title: "Level Check", sub: "Personal baseline" },
  { step: "02", title: "Weekly Tests", sub: "Copy & grammar check" },
  { step: "03", title: "Parent Sync", sub: "Progress meetings" },
  { step: "04", title: "Stage Award", sub: "Annual honours" },
];

const CYCLE_MS = 5600;

export function AdvanceMethod() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const active = METHOD_PILLARS[activeIndex] ?? METHOD_PILLARS[0];

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % METHOD_PILLARS.length);
    }, CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="methodology"
      className="bg-white py-14 sm:py-18 lg:py-22 border-b border-slate-200 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Clean Split Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
              <span className="h-[2px] w-5 rounded-full bg-gold" />
              <span>Why Advance English Works</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[2.5rem] font-semibold leading-[1.12] text-slate-950">
              How We Turn Hesitation Into{" "}
              <span className="italic text-primary">Lasting Fluency</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? "Resume storyboard tour" : "Pause storyboard tour"}
            className="self-start sm:self-auto inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-surface-subtle px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-primary/40 hover:text-primary transition-colors cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play className="h-3.5 w-3.5 text-primary" />
                <span>Resume Tour</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-primary" />
                <span>Visual Storyboard Tour</span>
              </>
            )}
          </button>
        </div>

        {/* Main Interactive Visual Storyboard Stage */}
        <div
          className="mt-7 sm:mt-9 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-7 items-stretch"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* LEFT: 4 Tactile Animated Step Selectors (2x2 Grid on Mobile, Rail on Desktop) */}
          <div className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3">
            {METHOD_PILLARS.map((pillar, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={cn(
                    "group relative overflow-hidden rounded-xl border p-3.5 sm:p-4 lg:p-5 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between",
                    isActive
                      ? "border-primary bg-primary text-white shadow-[0_14px_28px_-14px_rgba(15,43,91,0.55)]"
                      : "border-slate-200 bg-surface-subtle/75 text-slate-900 hover:border-primary/40 hover:bg-white",
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span
                        className={cn(
                          "font-mono text-[11px] font-bold tracking-wider",
                          isActive ? "text-gold" : "text-gold-deep",
                        )}
                      >
                        STEP {pillar.step}
                      </span>
                      <h3
                        className={cn(
                          "mt-1 font-sans text-sm sm:text-base lg:text-[17px] font-bold leading-snug",
                          isActive ? "text-white" : "text-slate-950",
                        )}
                      >
                        <span className="lg:hidden">{pillar.shortTitle}</span>
                        <span className="hidden lg:inline">{pillar.title}</span>
                      </h3>
                    </div>

                    <span
                      className={cn(
                        "hidden sm:flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold",
                        isActive
                          ? "bg-white/15 text-gold"
                          : "bg-white border border-slate-200 text-slate-500",
                      )}
                    >
                      {pillar.step}
                    </span>
                  </div>

                  <p
                    className={cn(
                      "hidden lg:block mt-1.5 text-[13px] leading-relaxed",
                      isActive ? "text-white/80" : "text-slate-600",
                    )}
                  >
                    {pillar.tagline}
                  </p>

                  {/* Animated Progress Line Inside Active Card */}
                  <div
                    className={cn(
                      "mt-3 h-[3px] w-full overflow-hidden rounded-full",
                      isActive ? "bg-white/20" : "bg-slate-200/80",
                    )}
                  >
                    {isActive && (
                      <div
                        key={`${activeIndex}-${isPaused ? "paused" : "run"}`}
                        className={cn(
                          "h-full bg-gold rounded-full",
                          !isPaused ? "animate-hero-progress" : "w-1/2",
                        )}
                        style={{ animationDuration: `${CYCLE_MS}ms` }}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: Bespoke Visual Storyboard Artwork + Live Animated Concept Explainer */}
          <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-200 bg-[#F5F7FB] shadow-editorial flex flex-col justify-between">
            {/* Top Crisp Light Storyboard Illustration Frame (No heavy dark overlay covering the art!) */}
            <div className="relative overflow-hidden aspect-[16/9.2] sm:aspect-[16/8.6] bg-[#F5F7FB] border-b border-slate-200/80">
              {METHOD_PILLARS.map((pillar, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <div
                    key={pillar.id}
                    aria-hidden={!isCurrent}
                    className={cn(
                      "absolute inset-0 transition-opacity duration-700 ease-out",
                      isCurrent
                        ? "opacity-100 z-10"
                        : "opacity-0 z-0 pointer-events-none",
                    )}
                  >
                    <img
                      src={pillar.illustration}
                      alt={pillar.illustrationAlt}
                      referrerPolicy="no-referrer"
                      className={cn(
                        "h-full w-full object-cover object-center will-change-transform",
                        isCurrent ? "animate-image-reveal" : "scale-100",
                      )}
                    />
                  </div>
                );
              })}

              {/* Clean Floating Corner Tags (Zero clutter over the artwork center!) */}
              <div className="absolute top-3 left-3.5 right-3.5 z-20 flex items-center justify-between gap-2">
                <span className="rounded-md bg-primary/95 backdrop-blur-sm px-2.5 py-1 font-mono text-[10.5px] sm:text-[11px] font-bold text-gold shadow-xs">
                  0{activeIndex + 1} / 04 · CONCEPT VISUAL
                </span>
                <span className="hidden sm:inline rounded-md bg-white/90 backdrop-blur-sm border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-primary shadow-xs">
                  {active.storyboardLabel}
                </span>
              </div>
            </div>

            {/* Bottom Interactive Concept Explainer Panel (Crisp White Canvas) */}
            <div
              key={`concept-${active.id}`}
              className="p-4 sm:p-6 bg-white flex-1 flex flex-col justify-between gap-4 animate-panel-enter"
            >
              {/* Concise Concept Headline */}
              <div>
                <h3 className="font-heading text-lg sm:text-xl font-semibold text-slate-950 leading-snug">
                  {active.title}
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
                  {active.tagline}
                </p>
              </div>

              {/* CONCEPT 01: Interactive Connected 4-Skill LSRW Mastery Visual */}
              {active.visualType === "lsrw" && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {LSRW_NODES.map((node, idx) => {
                    const Icon = node.icon;
                    return (
                      <div
                        key={node.label}
                        style={{ animationDelay: `${idx * 65}ms` }}
                        className="animate-chip-in rounded-xl border border-slate-200/90 bg-surface-subtle/80 p-3 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-gold">
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          <span className="font-mono text-[11px] font-bold text-primary tabular-nums">
                            {node.pct}%
                          </span>
                        </div>
                        <div>
                          <p className="font-sans text-xs sm:text-sm font-bold text-slate-950">
                            {node.label}
                          </p>
                          <p className="text-[11px] text-slate-500 leading-tight">
                            {node.sub}
                          </p>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-primary via-cobalt to-gold"
                            style={{ width: `${node.pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* CONCEPT 02: Animated Live Before → After Notebook Transformation */}
              {active.visualType === "notebook" && (
                <div className="grid grid-cols-1 sm:grid-cols-11 gap-2.5 items-center">
                  <div className="sm:col-span-5 rounded-xl border border-rose-200/90 bg-rose-50/60 p-3.5 space-y-1.5 animate-chip-in">
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-burgundy">
                      Before · Hesitant Draft
                    </span>
                    <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                      &ldquo;He{" "}
                      <span className="line-through decoration-burgundy decoration-2 font-semibold text-burgundy">
                        go
                      </span>{" "}
                      to school yesterday and{" "}
                      <span className="line-through decoration-burgundy decoration-2 font-semibold text-burgundy">
                        play good
                      </span>
                      .&rdquo;
                    </p>
                  </div>

                  <div className="sm:col-span-1 flex justify-center">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-gold shadow-xs rotate-90 sm:rotate-0">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div
                    style={{ animationDelay: "90ms" }}
                    className="sm:col-span-5 rounded-xl border border-primary/25 bg-surface-mist/60 p-3.5 space-y-1.5 animate-chip-in"
                  >
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-primary">
                      After · Advance English Craft
                    </span>
                    <p className="text-xs sm:text-[13px] text-slate-900 font-medium leading-relaxed">
                      &ldquo;He{" "}
                      <span className="rounded bg-gold-soft px-1 font-bold text-primary">
                        went
                      </span>{" "}
                      to school yesterday and{" "}
                      <span className="rounded bg-gold-soft px-1 font-bold text-primary">
                        played well
                      </span>
                      .&rdquo;
                    </p>
                  </div>
                </div>
              )}

              {/* CONCEPT 03: Live Animated Equalizer Voice Wave + 4 Activity Labs */}
              {active.visualType === "stage" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-xl border border-primary/15 bg-primary px-4 py-2.5 text-white">
                    <div className="flex items-center gap-2.5">
                      <Mic className="h-4 w-4 text-gold shrink-0" />
                      <span className="text-xs font-semibold">
                        Live Speaking Confidence Lab
                      </span>
                    </div>
                    <div
                      className="flex items-end gap-1 h-5"
                      aria-hidden="true"
                    >
                      {[0, 140, 280, 90, 220, 340, 180].map((delay, i) => (
                        <span
                          key={i}
                          style={{ animationDelay: `${delay}ms` }}
                          className="w-1 h-full rounded-full bg-gold animate-eq"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {STAGE_LABS.map((lab, idx) => (
                      <div
                        key={lab.label}
                        style={{ animationDelay: `${idx * 60}ms` }}
                        className="animate-chip-in rounded-xl border border-slate-200/90 bg-surface-subtle/80 p-3 space-y-1"
                      >
                        <div className="flex items-center gap-1.5">
                          {idx % 2 === 0 ? (
                            <Sparkles className="h-3.5 w-3.5 text-gold-deep shrink-0" />
                          ) : (
                            <MessageSquare className="h-3.5 w-3.5 text-primary shrink-0" />
                          )}
                          <p className="font-sans text-xs font-bold text-slate-950 truncate">
                            {lab.label}
                          </p>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-tight">
                          {lab.sub}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CONCEPT 04: 4-Milestone Student Growth Roadmap */}
              {active.visualType === "progress" && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {GROWTH_STAGES.map((stage, idx) => {
                    const isFinal = idx === 3;
                    return (
                      <div
                        key={stage.step}
                        style={{ animationDelay: `${idx * 65}ms` }}
                        className={cn(
                          "animate-chip-in rounded-xl border p-3 space-y-1.5",
                          isFinal
                            ? "border-gold/60 bg-gold-soft/55"
                            : "border-slate-200/90 bg-surface-subtle/80",
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={cn(
                              "font-mono text-[11px] font-bold",
                              isFinal ? "text-gold-deep" : "text-primary",
                            )}
                          >
                            {stage.step}
                          </span>
                          {isFinal ? (
                            <Award className="h-4 w-4 text-gold-deep" />
                          ) : idx === 2 ? (
                            <Users className="h-3.5 w-3.5 text-primary" />
                          ) : (
                            <ClipboardCheck className="h-3.5 w-3.5 text-primary" />
                          )}
                        </div>
                        <p className="font-sans text-xs sm:text-sm font-bold text-slate-950 leading-tight">
                          {stage.title}
                        </p>
                        <p className="text-[11px] text-slate-600 leading-tight">
                          {stage.sub}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Clean Offline Assurance Micro-Line */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-slate-500">
                <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                  100% Face-to-Face Offline Mentorship · Subhash Pally, Falakata
                </span>
                <span className="font-mono text-[11px] font-semibold text-gold-deep">
                  EST. 2015
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
