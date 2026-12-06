"use client";

import { useEffect, useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Headphones,
  Mic,
  Pause,
  PenTool,
  Play,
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
    storyboardLabel: "4-Skill Loop",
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
    storyboardLabel: "Mentorship Desk",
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
    storyboardLabel: "Speaking Stage",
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
    storyboardLabel: "Growth Curve",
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
  "Role-Play",
  "Story Telling",
  "Speech Delivery",
  "Word Building",
];

const GROWTH_STAGES = [
  { title: "Level Check", sub: "Personal baseline", icon: ClipboardCheck },
  { title: "Weekly Tests", sub: "Copy & grammar check", icon: PenTool },
  { title: "Parent Sync", sub: "Progress meetings", icon: Users },
  { title: "Stage Award", sub: "Annual honours", icon: Award },
];

const CYCLE_MS = 5600;

function PillarDetail({
  type,
}: {
  type: MethodStoryboardPillar["visualType"];
}) {
  if (type === "lsrw") {
    return (
      <ul className="grid grid-cols-2 gap-x-5 gap-y-4">
        {LSRW_NODES.map((node) => {
          const Icon = node.icon;
          return (
            <li key={node.label}>
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                  <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {node.label}
                </span>
                <span className="font-mono text-xs font-bold tabular-nums text-primary">
                  {node.pct}%
                </span>
              </div>
              <p className="mt-0.5 text-xs leading-snug text-slate-500">
                {node.sub}
              </p>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${node.pct}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    );
  }

  if (type === "notebook") {
    return (
      <div className="divide-y divide-slate-200 rounded-xl bg-surface-subtle px-4">
        <div className="py-3">
          <p className="text-[11px] font-bold uppercase tracking-wider text-burgundy">
            Before
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-700">
            &ldquo;He{" "}
            <span className="font-semibold text-burgundy line-through decoration-burgundy decoration-2">
              go
            </span>{" "}
            to school yesterday and{" "}
            <span className="font-semibold text-burgundy line-through decoration-burgundy decoration-2">
              play good
            </span>
            .&rdquo;
          </p>
        </div>
        <div className="py-3">
          <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
            After · Advance English
          </p>
          <p className="mt-1 text-sm font-medium leading-relaxed text-slate-900">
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
    );
  }

  if (type === "stage") {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-soft text-primary">
            <Mic className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold text-slate-900">
            Live speaking practice
          </span>
          <div className="flex h-5 items-end gap-1" aria-hidden="true">
            {[0, 140, 280, 90, 220, 340, 180].map((delay, i) => (
              <span
                key={i}
                style={{ animationDelay: `${delay}ms` }}
                className="animate-eq h-full w-1 rounded-full bg-gold"
              />
            ))}
          </div>
        </div>
        <ul className="flex flex-wrap gap-2">
          {STAGE_LABS.map((lab) => (
            <li
              key={lab}
              className="rounded-full bg-surface-subtle px-3 py-1.5 text-xs font-semibold text-slate-800"
            >
              {lab}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <ol className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-4">
      {GROWTH_STAGES.map((stage, idx) => {
        const Icon = stage.icon;
        const isFinal = idx === GROWTH_STAGES.length - 1;
        return (
          <li key={stage.title} className="flex items-start gap-2.5">
            <span
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                isFinal
                  ? "bg-gold-soft text-gold-deep"
                  : "bg-surface-subtle text-primary",
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold leading-tight text-slate-900">
                {stage.title}
              </span>
              <span className="mt-0.5 block text-xs leading-snug text-slate-500">
                {stage.sub}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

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
      className="overflow-x-clip border-b border-slate-200 bg-white py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
              <span className="h-[2px] w-5 rounded-full bg-gold" />
              <span>Why Advance English Works</span>
            </div>
            <h2 className="mt-2 font-heading text-[1.65rem] font-semibold leading-[1.15] text-balance text-slate-950 sm:text-3xl lg:text-[2.35rem]">
              How We Turn Hesitation Into{" "}
              <span className="italic text-primary">Lasting Fluency</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? "Resume auto-play" : "Pause auto-play"}
            className="inline-flex cursor-pointer items-center gap-2 self-start rounded-full border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-primary/40 hover:text-primary sm:self-auto"
          >
            {isPaused ? (
              <>
                <Play className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>Resume tour</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>Pause tour</span>
              </>
            )}
          </button>
        </div>

        <div
          className="mt-6 grid grid-cols-1 gap-6 sm:mt-8 lg:grid-cols-12 lg:items-start lg:gap-10"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <figure className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface-subtle sm:aspect-[16/10] lg:aspect-[4/3]">
              {METHOD_PILLARS.map((pillar, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <div
                    key={pillar.id}
                    aria-hidden={!isCurrent}
                    className={cn(
                      "absolute inset-0 transition-opacity duration-700 ease-out",
                      isCurrent
                        ? "z-10 opacity-100"
                        : "pointer-events-none z-0 opacity-0",
                    )}
                  >
                    <img
                      src={pillar.illustration}
                      alt={pillar.illustrationAlt}
                      referrerPolicy="no-referrer"
                      className={cn(
                        "h-full w-full object-cover object-center",
                        isCurrent && "animate-image-reveal",
                      )}
                    />
                  </div>
                );
              })}
              <span className="absolute left-3 top-3 z-20 rounded-full bg-white/95 px-2.5 py-1 font-mono text-[11px] font-bold text-primary shadow-sm">
                0{activeIndex + 1} / 0{METHOD_PILLARS.length}
              </span>
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                100% face-to-face offline mentorship
              </span>
              <span className="text-slate-500">{active.storyboardLabel}</span>
            </figcaption>
          </figure>

          <ol className="border-t border-slate-200 lg:col-span-6">
            {METHOD_PILLARS.map((pillar, idx) => {
              const isActive = idx === activeIndex;
              const panelId = `method-panel-${pillar.id}`;
              return (
                <li
                  key={pillar.id}
                  className="relative border-b border-slate-200"
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-expanded={isActive}
                      aria-controls={panelId}
                      className="flex w-full cursor-pointer items-center gap-3 py-4 text-left sm:gap-4 sm:py-5"
                    >
                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold transition-colors",
                          isActive
                            ? "bg-primary text-white"
                            : "bg-surface-subtle text-slate-500",
                        )}
                      >
                        {pillar.step}
                      </span>
                      <span
                        className={cn(
                          "min-w-0 flex-1 font-heading text-base font-semibold leading-snug transition-colors sm:text-lg",
                          isActive ? "text-slate-950" : "text-slate-600",
                        )}
                      >
                        <span className="sm:hidden">{pillar.shortTitle}</span>
                        <span className="hidden sm:inline">{pillar.title}</span>
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-label={pillar.title}
                    aria-hidden={!isActive}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-300 ease-out",
                      isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-4 pb-5 pl-11 sm:pl-12">
                        <p className="text-sm font-medium leading-relaxed text-slate-800 sm:hidden">
                          {pillar.title}
                        </p>
                        <p className="text-sm leading-relaxed text-slate-600">
                          {pillar.tagline}
                        </p>
                        <PillarDetail type={pillar.visualType} />
                      </div>
                    </div>
                  </div>

                  {isActive && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-[-1px] h-[2px] overflow-hidden bg-slate-200"
                    >
                      <div
                        key={`${activeIndex}-${isPaused ? "paused" : "run"}`}
                        className={cn(
                          "h-full bg-gold",
                          isPaused ? "w-1/2" : "animate-hero-progress",
                        )}
                        style={{ animationDuration: `${CYCLE_MS}ms` }}
                      />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
