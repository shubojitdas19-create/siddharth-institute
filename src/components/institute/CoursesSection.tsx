"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Calculator,
  Check,
  ChevronRight,
  FlaskConical,
  Layers,
  MapPin,
  Mic,
  Sparkles,
  Users,
} from "lucide-react";
import {
  ACADEMIC_BATCHES,
  CLASS_11_SEMESTERS,
  SPECIAL_SUBJECT_BATCHES,
  SPOKEN_LEVELS,
  type AcademicWingId,
  type BatchSelectionPayload,
  type TrackId,
} from "@/data/batches";
import { cn } from "@/lib/utils";

interface CoursesSectionProps {
  onSelectBatch: (payload: BatchSelectionPayload) => void;
}

interface AcademicSelectableItem {
  id: string;
  wing: AcademicWingId;
  shortTitle: string;
  compactLabel: string;
  title: string;
  mediumTag: string;
  focus: string;
  highlights: string[];
  semesterNumber?: 1 | 2 | 3 | 4;
  semesterId?: string;
  accent: "navy" | "burgundy" | "gold";
}

const WING_META: Record<
  AcademicWingId,
  {
    label: string;
    mobileLabel: string;
    range: string;
  }
> = {
  primary: {
    label: "Primary Wing",
    mobileLabel: "Primary 1–5",
    range: "Classes 1 – 5",
  },
  secondary: {
    label: "Secondary Wing",
    mobileLabel: "Secondary 6–10",
    range: "Classes 6 – 10",
  },
  "higher-secondary": {
    label: "Higher Secondary",
    mobileLabel: "HS 11–12",
    range: "Classes 11 – 12",
  },
};

function getWingItems(wing: AcademicWingId): AcademicSelectableItem[] {
  const items: AcademicSelectableItem[] = [];
  for (const batch of ACADEMIC_BATCHES) {
    if (batch.wing !== wing) continue;
    if (batch.isSemesterWise && batch.semesters) {
      for (const sem of batch.semesters) {
        items.push({
          id: sem.id,
          wing,
          shortTitle: `Semester ${sem.semesterNumber}`,
          compactLabel: `Sem ${sem.semesterNumber}`,
          title: sem.label,
          mediumTag: `Class 11 · Semester 0${sem.semesterNumber} of 04`,
          focus: sem.focus,
          highlights: sem.highlights,
          semesterNumber: sem.semesterNumber,
          semesterId: sem.id,
          accent: "navy",
        });
      }
    } else {
      items.push({
        id: batch.id,
        wing,
        shortTitle:
          batch.id === "class-5-em"
            ? "Class 5 · English Med."
            : batch.id === "class-5-bm"
            ? "Class 5 · Bengali Med."
            : batch.className,
        compactLabel:
          batch.id === "class-5-em"
            ? "Class 5 (EN)"
            : batch.id === "class-5-bm"
            ? "Class 5 (BN)"
            : batch.className,
        title: batch.title,
        mediumTag: batch.mediumTag,
        focus: batch.focus,
        highlights: batch.highlights,
        accent:
          batch.id === "class-5-bm"
            ? "burgundy"
            : batch.id === "class-10-all" || batch.id === "class-12-all"
            ? "gold"
            : "navy",
      });
    }
  }
  return items;
}

const WING_ITEMS: Record<AcademicWingId, AcademicSelectableItem[]> = {
  primary: getWingItems("primary"),
  secondary: getWingItems("secondary"),
  "higher-secondary": getWingItems("higher-secondary"),
};

const TRACK_TABS: {
  id: TrackId;
  label: string;
  mobileLabel: string;
  sublabel: string;
  icon: typeof BookOpenCheck;
}[] = [
  {
    id: "academic",
    label: "School Academic",
    mobileLabel: "Academic",
    sublabel: "Classes 1–12",
    icon: BookOpenCheck,
  },
  {
    id: "spoken",
    label: "Spoken English",
    mobileLabel: "Spoken",
    sublabel: "5-Level Ladder",
    icon: Mic,
  },
  {
    id: "special",
    label: "Special Subjects",
    mobileLabel: "Math & Sci",
    sublabel: "Math & Science",
    icon: Layers,
  },
];

export function CoursesSection({ onSelectBatch }: CoursesSectionProps) {
  const [activeTrack, setActiveTrack] = useState<TrackId>("academic");
  const [activeWing, setActiveWing] = useState<AcademicWingId>("primary");
  const [selectedAcademicByWing, setSelectedAcademicByWing] = useState<
    Record<AcademicWingId, string>
  >({
    primary: "class-5-em",
    secondary: "class-10-all",
    "higher-secondary": "class-11-sem-1",
  });
  const [activeSpokenIndex, setActiveSpokenIndex] = useState<number>(0);

  const currentWingItems = WING_ITEMS[activeWing];
  const selectedAcademicId = selectedAcademicByWing[activeWing];
  const currentAcademicIndex = Math.max(
    0,
    currentWingItems.findIndex((item) => item.id === selectedAcademicId),
  );
  const selectedAcademic =
    currentWingItems[currentAcademicIndex] ?? currentWingItems[0];
  const currentWingMeta = WING_META[activeWing];

  const activeSpoken = SPOKEN_LEVELS[activeSpokenIndex] ?? SPOKEN_LEVELS[0];
  function selectAcademicItem(id: string) {
    setSelectedAcademicByWing((prev) => ({ ...prev, [activeWing]: id }));
  }

  function stepAcademic(dir: -1 | 1) {
    const nextIdx =
      (currentAcademicIndex + dir + currentWingItems.length) %
      currentWingItems.length;
    selectAcademicItem(currentWingItems[nextIdx].id);
  }

  return (
    <section
      id="courses"
      className="relative bg-surface-subtle py-4 sm:py-5 lg:py-6 border-b border-slate-200 overflow-x-clip"
    >
      {/* Subtle Top Luminous Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-white/75 to-transparent"
      />

      <div className="relative mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Centered Section Heading + Responsive Course Switcher */}
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex max-w-2xl flex-col items-center gap-1.5">
            <div className="inline-flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.13em] text-gold-deep sm:text-xs">
              <span className="h-[2px] w-5 rounded-full bg-gold" />
              <span>Courses &amp; Offline Batches</span>
              <span className="h-[2px] w-5 rounded-full bg-gold" />
            </div>
            <h2 className="font-heading text-2xl font-semibold leading-[1.12] text-slate-950 sm:text-3xl lg:text-[2.125rem]">
              Find Your <span className="italic text-primary">Learning Path</span>
            </h2>
            <p className="max-w-[34rem] text-[13px] leading-relaxed text-slate-600 sm:text-sm">
              Explore school classes, spoken-English levels, and specialist subject batches.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Course tracks"
            className="grid w-full max-w-2xl grid-cols-3 gap-1 rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-[0_8px_24px_-14px_rgba(15,43,91,0.16)]"
          >
            {TRACK_TABS.map((tab) => {
              const isActive = activeTrack === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTrack(tab.id)}
                  className={cn(
                    "group flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-2 text-center transition-all duration-200 hover:-translate-y-0.5 sm:flex-row sm:justify-start sm:gap-2 sm:px-2.5 sm:text-left xl:px-3", 
                    isActive
                      ? "bg-primary text-white shadow-[0_8px_18px_-8px_rgba(15,43,91,0.6)]"
                      : "text-slate-600 hover:bg-surface-subtle hover:text-primary",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center rounded-lg transition-colors sm:size-8 lg:hidden xl:flex xl:size-8",
                      isActive
                        ? "bg-white/15 text-gold"
                        : "bg-surface-mist/80 text-primary group-hover:bg-primary/10",
                    )}
                  >
                    <Icon className="size-4" />
                  </span>
                  <span className="flex flex-col leading-tight min-w-0">
                    <span className="max-w-full truncate text-[10.5px] font-bold sm:text-xs xl:text-[13px]">
                      <span className="hidden sm:inline">{tab.label}</span>
                      <span className="sm:hidden">{tab.mobileLabel}</span>
                    </span>
                    <span
                      className={cn(
                        "hidden text-[10px] font-medium xl:inline", 
                        isActive ? "text-white/75" : "text-slate-400",
                      )}
                    >
                      {tab.sublabel}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ============================================================
            TRACK 1: SCHOOL ACADEMIC BATCHES (INTERACTIVE SPLIT-STAGE)
           ============================================================ */}
        {activeTrack === "academic" && (
          <div
            key="track-academic"
            className="mt-4 flex flex-col gap-3 animate-panel-enter sm:mt-5"
          >
            {/* Wing Selector Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div
                role="tablist"
                aria-label="Academic wings"
                className="grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-2"
              >
                {(
                  ["primary", "secondary", "higher-secondary"] as AcademicWingId[]
                ).map((wingId, idx) => {
                  const meta = WING_META[wingId];
                  const isActive = activeWing === wingId;
                  return (
                    <button
                      key={wingId}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveWing(wingId)}
                      className={cn(
                        "inline-flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2.5 text-xs font-semibold transition-all sm:min-h-0 sm:justify-start sm:gap-2 sm:px-4 sm:text-[13.5px]",
                        wingId === "higher-secondary" && "col-span-2 sm:col-span-1",
                        isActive
                          ? "border-primary bg-primary text-white shadow-[0_6px_16px_-6px_rgba(15,43,91,0.45)]"
                          : "border-slate-200 bg-white text-slate-700 hover:border-primary/40 hover:text-primary",
                      )}
                    >
                      <span
                        className={cn(
                          "hidden sm:inline font-mono text-[11px] tabular-nums",
                          isActive ? "text-gold" : "text-slate-400",
                        )}
                      >
                        0{idx + 1}
                      </span>
                      <span className="hidden sm:inline">{meta.label}</span>
                      <span className="sm:hidden">{meta.mobileLabel}</span>
                      <span
                        className={cn(
                          "hidden md:inline rounded px-1.5 py-0.5 text-[10.5px] font-semibold",
                          isActive
                            ? "bg-white/15 text-white"
                            : "bg-surface-subtle text-slate-500",
                        )}
                      >
                        {meta.range}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden xl:flex items-center gap-4 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-gold-deep" />
                  Subhash Pally, Falakata
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-primary" />
                  Focused Offline Batches
                </span>
              </div>
            </div>

            {/* MOBILE-ONLY ZERO-CLIP GRID SELECTOR (No horizontal scroll slicing!) */}
            <div className="lg:hidden flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
              <div className="flex items-center justify-between gap-3 px-0.5">
                <span className="text-xs font-semibold text-slate-700">Choose a batch</span>
                <span className="rounded-md bg-surface-subtle px-2 py-1 font-mono text-[10px] font-semibold text-primary tabular-nums">
                  {String(currentAcademicIndex + 1).padStart(2, "0")} / {String(currentWingItems.length).padStart(2, "0")}
                </span>
              </div>

              {/* Primary Wing Mobile Grid: 4 cols for Class 1-4 + 2 cols for Separate Class 5 EN / BN */}
              {activeWing === "primary" && (
                <div className="space-y-2">
                  <div className="grid grid-cols-4 gap-1.5">
                    {WING_ITEMS.primary.slice(0, 4).map((item) => {
                      const isSelected = item.id === selectedAcademic.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => selectAcademicItem(item.id)}
                          className={cn(
                            "rounded-lg border py-2 text-center text-xs font-bold transition-all cursor-pointer",
                            isSelected
                              ? "border-primary bg-primary text-white shadow-xs"
                              : "border-slate-200 bg-surface-subtle text-slate-800 hover:border-primary/40",
                          )}
                        >
                          {item.compactLabel}
                        </button>
                      );
                    })}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {WING_ITEMS.primary.slice(4).map((item) => {
                      const isSelected = item.id === selectedAcademic.id;
                      const isBengali = item.id === "class-5-bm";
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => selectAcademicItem(item.id)}
                          className={cn(
                            "flex min-h-12 items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-center text-[11px] font-bold leading-tight transition-all cursor-pointer",
                            isSelected
                              ? isBengali
                                ? "border-burgundy bg-burgundy text-white shadow-xs"
                                : "border-primary bg-primary text-white shadow-xs"
                              : "border-slate-200 bg-surface-subtle text-slate-900 hover:border-primary/40",
                          )}
                        >
                          <span
                            className={cn(
                              "h-2 w-2 rounded-full shrink-0",
                              isSelected
                                ? "bg-gold"
                                : isBengali
                                ? "bg-burgundy"
                                : "bg-primary",
                            )}
                          />
                          <span className="leading-tight">
                            <span className="block">Class 5</span>
                            <span className={cn("block text-[10px]", isSelected ? "text-white/75" : "text-slate-500")}>
                              {isBengali ? "Bengali medium" : "English medium"}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Secondary Wing Mobile Grid: 4 cols for Class 6-9 + Full-width Class 10 Board */}
              {activeWing === "secondary" && (
                <div className="space-y-2">
                  <div className="grid grid-cols-4 gap-1.5">
                    {WING_ITEMS.secondary.slice(0, 4).map((item) => {
                      const isSelected = item.id === selectedAcademic.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => selectAcademicItem(item.id)}
                          className={cn(
                            "rounded-lg border py-2 text-center text-xs font-bold transition-all cursor-pointer",
                            isSelected
                              ? "border-primary bg-primary text-white shadow-xs"
                              : "border-slate-200 bg-surface-subtle text-slate-800 hover:border-primary/40",
                          )}
                        >
                          {item.compactLabel}
                        </button>
                      );
                    })}
                  </div>
                  {(() => {
                    const boardItem = WING_ITEMS.secondary[4];
                    const isSelected = boardItem.id === selectedAcademic.id;
                    return (
                      <button
                        type="button"
                        onClick={() => selectAcademicItem(boardItem.id)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-lg border px-3.5 py-2.5 text-xs font-bold transition-all cursor-pointer",
                          isSelected
                            ? "border-primary bg-primary text-white shadow-xs"
                            : "border-gold/55 bg-gold-soft/60 text-slate-900",
                        )}
                      >
                        <span>Class 10 — Madhyamik Board Batch</span>
                        <ChevronRight
                          className={cn(
                            "h-4 w-4 shrink-0",
                            isSelected ? "text-gold" : "text-primary",
                          )}
                        />
                      </button>
                    );
                  })()}
                </div>
              )}

              {/* Higher Secondary Mobile Grid: 4 cols for Class 11 Sem 1-4 + Full-width Class 12 */}
              {activeWing === "higher-secondary" && (
                <div className="space-y-2">
                  <div className="grid grid-cols-4 gap-1.5">
                    {WING_ITEMS["higher-secondary"].slice(0, 4).map((semItem) => {
                      const isSelected = semItem.id === selectedAcademic.id;
                      return (
                        <button
                          key={semItem.id}
                          type="button"
                          onClick={() => selectAcademicItem(semItem.id)}
                          className={cn(
                            "rounded-lg border py-2 text-center text-xs font-bold transition-all cursor-pointer",
                            isSelected
                              ? "border-primary bg-primary text-white shadow-xs"
                              : "border-slate-200 bg-surface-subtle text-slate-800 hover:border-primary/40",
                          )}
                        >
                          11 · {semItem.compactLabel}
                        </button>
                      );
                    })}
                  </div>
                  {(() => {
                    const c12Item = WING_ITEMS["higher-secondary"][4];
                    const isSelected = c12Item.id === selectedAcademic.id;
                    return (
                      <button
                        type="button"
                        onClick={() => selectAcademicItem(c12Item.id)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-lg border px-3.5 py-2.5 text-xs font-bold transition-all cursor-pointer",
                          isSelected
                            ? "border-primary bg-primary text-white shadow-xs"
                            : "border-slate-200 bg-surface-subtle text-slate-900",
                        )}
                      >
                        <span>Class 12 — Higher Secondary Final</span>
                        <ChevronRight
                          className={cn(
                            "h-4 w-4 shrink-0",
                            isSelected ? "text-gold" : "text-primary",
                          )}
                        />
                      </button>
                    );
                  })()}
                </div>
              )}
            </div>

            {/* Unified Interactive Explorer Card */}
            <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-slate-200 bg-white shadow-editorial">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* DESKTOP LEFT COLUMN (5 cols): Tactile Class Selector Rail */}
                <div className="hidden lg:flex lg:col-span-5 flex-col justify-between gap-3.5 border-r border-slate-200 bg-slate-50/80 p-4 xl:p-5">
                  {/* PRIMARY WING SELECTOR */}
                  {activeWing === "primary" && (
                    <div
                      key="wing-primary"
                      className="flex flex-col gap-3.5 animate-panel-enter"
                    >
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                          Foundation Batches · English Medium
                        </p>
                        <div className="grid grid-cols-2 gap-2.5">
                          {WING_ITEMS.primary.slice(0, 4).map((item) => {
                            const isSelected = item.id === selectedAcademic.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => selectAcademicItem(item.id)}
                                className={cn(
                                  "group flex items-center justify-between rounded-lg border px-3.5 py-3 text-left transition-all duration-200 cursor-pointer",
                                  isSelected
                                    ? "border-primary bg-primary text-white shadow-[0_8px_18px_-8px_rgba(15,43,91,0.55)]"
                                    : "border-slate-200 bg-white text-slate-900 hover:border-primary/40 hover:-translate-y-0.5",
                                )}
                              >
                                <div className="min-w-0">
                                  <p className="font-sans text-[14.5px] font-bold leading-tight">
                                    {item.shortTitle}
                                  </p>
                                  <p
                                    className={cn(
                                      "mt-0.5 text-[11px]",
                                      isSelected
                                        ? "text-white/75"
                                        : "text-slate-500",
                                    )}
                                  >
                                    English Medium
                                  </p>
                                </div>
                                <ChevronRight
                                  className={cn(
                                    "h-4 w-4 shrink-0 transition-transform",
                                    isSelected
                                      ? "text-gold translate-x-0.5"
                                      : "text-slate-300 group-hover:text-primary",
                                  )}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* STRICTLY SEPARATE CLASS 5 MEDIUM SPLIT */}
                      <div className="pt-2 border-t border-slate-200/90">
                        <div className="flex items-center justify-between mb-2.5 pt-1">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                            Class 5 · Separate Medium Batches
                          </p>
                          <span className="text-[10.5px] font-bold text-gold-deep">
                            Never Combined
                          </span>
                        </div>

                        <div className="space-y-2.5">
                          {WING_ITEMS.primary.slice(4).map((item) => {
                            const isSelected = item.id === selectedAcademic.id;
                            const isBengali = item.id === "class-5-bm";
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => selectAcademicItem(item.id)}
                                className={cn(
                                  "group flex w-full items-center justify-between rounded-lg border px-4 py-3.5 text-left transition-all duration-200 cursor-pointer",
                                  isSelected
                                    ? isBengali
                                      ? "border-burgundy bg-burgundy text-white shadow-[0_8px_18px_-8px_rgba(159,18,57,0.5)]"
                                      : "border-primary bg-primary text-white shadow-[0_8px_18px_-8px_rgba(15,43,91,0.55)]"
                                    : "border-slate-200 bg-white text-slate-900 hover:border-primary/40 hover:-translate-y-0.5",
                                )}
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <span
                                    className={cn(
                                      "h-2.5 w-2.5 rounded-full shrink-0",
                                      isSelected
                                        ? "bg-gold"
                                        : isBengali
                                        ? "bg-burgundy"
                                        : "bg-primary",
                                    )}
                                  />
                                  <div className="min-w-0">
                                    <p className="font-sans text-[14.5px] font-bold leading-tight truncate">
                                      {item.title}
                                    </p>
                                    <p
                                      className={cn(
                                        "mt-0.5 text-[11px]",
                                        isSelected
                                          ? "text-white/80"
                                          : "text-slate-500",
                                      )}
                                    >
                                      {isBengali
                                        ? "Dedicated Bengali Medium Classroom"
                                        : "Dedicated English Medium Classroom"}
                                    </p>
                                  </div>
                                </div>
                                <ChevronRight
                                  className={cn(
                                    "h-4 w-4 shrink-0 transition-transform",
                                    isSelected
                                      ? "text-gold translate-x-0.5"
                                      : "text-slate-300 group-hover:text-primary",
                                  )}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SECONDARY WING SELECTOR */}
                  {activeWing === "secondary" && (
                    <div
                      key="wing-secondary"
                      className="flex flex-col gap-3.5 animate-panel-enter"
                    >
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                          Middle &amp; Pre-Board Classes
                        </p>
                        <div className="grid grid-cols-2 gap-2.5">
                          {WING_ITEMS.secondary.slice(0, 4).map((item) => {
                            const isSelected = item.id === selectedAcademic.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => selectAcademicItem(item.id)}
                                className={cn(
                                  "group flex items-center justify-between rounded-lg border px-3.5 py-3.5 text-left transition-all duration-200 cursor-pointer",
                                  isSelected
                                    ? "border-primary bg-primary text-white shadow-[0_8px_18px_-8px_rgba(15,43,91,0.55)]"
                                    : "border-slate-200 bg-white text-slate-900 hover:border-primary/40 hover:-translate-y-0.5",
                                )}
                              >
                                <div className="min-w-0">
                                  <p className="font-sans text-[14.5px] font-bold leading-tight">
                                    {item.shortTitle}
                                  </p>
                                  <p
                                    className={cn(
                                      "mt-0.5 text-[11px] truncate",
                                      isSelected
                                        ? "text-white/75"
                                        : "text-slate-500",
                                    )}
                                  >
                                    {item.mediumTag}
                                  </p>
                                </div>
                                <ChevronRight
                                  className={cn(
                                    "h-4 w-4 shrink-0",
                                    isSelected
                                      ? "text-gold"
                                      : "text-slate-300 group-hover:text-primary",
                                  )}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {(() => {
                        const boardItem = WING_ITEMS.secondary[4];
                        const isSelected = boardItem.id === selectedAcademic.id;
                        return (
                          <div className="pt-2 border-t border-slate-200/90">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-deep mb-2.5 pt-1">
                              Madhyamik &amp; Board Exam Year
                            </p>
                            <button
                              type="button"
                              onClick={() => selectAcademicItem(boardItem.id)}
                              className={cn(
                                "group flex w-full items-center justify-between rounded-lg border px-4 py-4 text-left transition-all duration-200 cursor-pointer",
                                isSelected
                                  ? "border-primary bg-primary text-white shadow-[0_10px_22px_-10px_rgba(15,43,91,0.6)]"
                                  : "border-gold/55 bg-gold-soft/55 text-slate-900 hover:border-primary/50 hover:bg-white",
                              )}
                            >
                              <div>
                                <p className="font-sans text-[15px] font-bold leading-tight">
                                  {boardItem.title}
                                </p>
                                <p
                                  className={cn(
                                    "mt-0.5 text-xs",
                                    isSelected
                                      ? "text-white/80"
                                      : "text-slate-600",
                                  )}
                                >
                                  Mock Test Series · Unseen Passages · Writing Craft
                                </p>
                              </div>
                              <ChevronRight
                                className={cn(
                                  "h-4 w-4 shrink-0",
                                  isSelected ? "text-gold" : "text-primary",
                                )}
                              />
                            </button>
                          </div>
                        );
                      })()}
                    </div>
                  )}

                  {/* HIGHER SECONDARY WING SELECTOR */}
                  {activeWing === "higher-secondary" && (
                    <div
                      key="wing-hs"
                      className="flex flex-col gap-3.5 animate-panel-enter"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2.5">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                            Class 11 · Individual Semesters
                          </p>
                          <span className="font-mono text-[10.5px] font-semibold text-gold-deep">
                            SEM 1 – 4
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2.5">
                          {WING_ITEMS["higher-secondary"]
                            .slice(0, 4)
                            .map((semItem, idx) => {
                              const isSelected =
                                semItem.id === selectedAcademic.id;
                              return (
                                <button
                                  key={semItem.id}
                                  type="button"
                                  onClick={() => selectAcademicItem(semItem.id)}
                                  className={cn(
                                    "group flex flex-col justify-between rounded-lg border px-3.5 py-3 text-left transition-all duration-200 cursor-pointer",
                                    isSelected
                                      ? "border-primary bg-primary text-white shadow-[0_8px_18px_-8px_rgba(15,43,91,0.55)]"
                                      : "border-slate-200 bg-white text-slate-900 hover:border-primary/40 hover:-translate-y-0.5",
                                  )}
                                >
                                  <span
                                    className={cn(
                                      "font-mono text-[10.5px] font-semibold",
                                      isSelected
                                        ? "text-gold"
                                        : "text-slate-400",
                                    )}
                                  >
                                    CLASS 11 · SEM 0{idx + 1}
                                  </span>
                                  <div className="mt-1 flex items-center justify-between">
                                    <span className="font-sans text-[14.5px] font-bold">
                                      Semester {idx + 1}
                                    </span>
                                    <ChevronRight
                                      className={cn(
                                        "h-3.5 w-3.5",
                                        isSelected
                                          ? "text-gold"
                                          : "text-slate-300 group-hover:text-primary",
                                      )}
                                    />
                                  </div>
                                </button>
                              );
                            })}
                        </div>
                      </div>

                      {(() => {
                        const c12Item = WING_ITEMS["higher-secondary"][4];
                        const isSelected = c12Item.id === selectedAcademic.id;
                        return (
                          <div className="pt-2 border-t border-slate-200/90">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-deep mb-2.5 pt-1">
                              Higher Secondary Final Year
                            </p>
                            <button
                              type="button"
                              onClick={() => selectAcademicItem(c12Item.id)}
                              className={cn(
                                "group flex w-full items-center justify-between rounded-lg border px-4 py-3.5 text-left transition-all duration-200 cursor-pointer",
                                isSelected
                                  ? "border-primary bg-primary text-white shadow-[0_10px_22px_-10px_rgba(15,43,91,0.6)]"
                                  : "border-slate-200 bg-white text-slate-900 hover:border-primary/40",
                              )}
                            >
                              <div>
                                <p className="font-sans text-[15px] font-bold leading-tight">
                                  {c12Item.title}
                                </p>
                                <p
                                  className={cn(
                                    "mt-0.5 text-xs",
                                    isSelected
                                      ? "text-white/80"
                                      : "text-slate-500",
                                  )}
                                >
                                  Prose, Poetry, Drama &amp; HS Model Series
                                </p>
                              </div>
                              <ChevronRight
                                className={cn(
                                  "h-4 w-4 shrink-0",
                                  isSelected ? "text-gold" : "text-slate-400",
                                )}
                              />
                            </button>
                          </div>
                        );
                      })()}
                    </div>
                  )}

                  {/* Clean Left-Rail Footer */}
                  <div className="flex items-center justify-between border-t border-slate-200/80 pt-3.5 text-[11.5px] text-slate-500">
                    <span>Personal Copy Review · Weekly Tests</span>
                    <span className="font-mono font-semibold text-primary tabular-nums">
                      0{currentAcademicIndex + 1} / 0{currentWingItems.length}
                    </span>
                  </div>
                </div>

                {/* RIGHT COLUMN (7 cols on PC, Full-Width on Mobile): Live Animated Spotlight */}
                <div
                  key={selectedAcademic.id}
                  className="lg:col-span-7 min-w-0 flex flex-col justify-between animate-panel-enter"
                >
                  <div>
                    <div className="flex min-h-32 flex-col justify-between gap-4 bg-primary p-4 text-white sm:min-h-40 sm:p-6">
                      <div className="relative flex flex-wrap items-center gap-2">
                        <span className="rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white">
                          {selectedAcademic.mediumTag}
                        </span>
                        <span className="rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/90">Offline</span>
                      </div>
                      <div className="relative mt-4">
                        <p className="text-[11px] font-semibold tracking-wide text-gold sm:text-xs">
                          {currentWingMeta.label} · {currentWingMeta.range}
                        </p>
                        <h3 className="mt-0.5 max-w-[88%] font-heading text-lg font-semibold leading-tight text-white sm:text-2xl">
                          {selectedAcademic.title}
                        </h3>
                      </div>
                    </div>

                    {/* Crisp Spotlight Details */}
                    <div className="flex flex-col gap-3 p-4 sm:gap-4 sm:p-5 lg:p-6">
                      <p className="text-[13.5px] sm:text-[15px] leading-relaxed text-slate-600">
                        {selectedAcademic.focus}
                      </p>

                      {/* Staggered Animated Feature Tiles */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5">
                        {selectedAcademic.highlights.map((item, idx) => (
                          <div
                            key={item}
                            style={{ animationDelay: `${idx * 60}ms` }}
                            className="animate-chip-in flex items-center sm:items-start gap-2.5 rounded-lg border border-slate-200/85 bg-surface-subtle/85 px-3.5 py-2.5 sm:py-3"
                          >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-primary/10 text-primary">
                              <Check className="h-3.5 w-3.5" />
                            </span>
                            <span className="text-xs font-semibold text-slate-800 leading-snug">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Class 5 Separate Medium Quick-Switch Callout */}
                      {(selectedAcademic.id === "class-5-em" ||
                        selectedAcademic.id === "class-5-bm") && (
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs">
                          <span className="text-slate-600">
                            Class 5 English &amp; Bengali Medium run in{" "}
                            <strong className="text-slate-900">
                              strictly separate classrooms
                            </strong>
                            .
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              selectAcademicItem(
                                selectedAcademic.id === "class-5-em"
                                  ? "class-5-bm"
                                  : "class-5-em",
                              )
                            }
                            className="font-bold text-primary hover:underline cursor-pointer whitespace-nowrap self-start sm:self-auto"
                          >
                            Switch to{" "}
                            {selectedAcademic.id === "class-5-em"
                              ? "Bengali Medium →"
                              : "English Medium →"}
                          </button>
                        </div>
                      )}

                      {/* Class 11 Animated 4-Semester Progression Strip */}
                      {selectedAcademic.semesterNumber && (
                        <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 space-y-2.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate-700">
                              Class 11 Semester Roadmap
                            </span>
                            <span className="font-mono text-[11px] font-semibold text-primary">
                              Step {selectedAcademic.semesterNumber} of 4
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-primary via-cobalt to-gold transition-all duration-500 ease-out"
                              style={{
                                width: `${(selectedAcademic.semesterNumber / 4) * 100}%`,
                              }}
                            />
                          </div>
                          <div className="grid grid-cols-4 gap-1.5">
                            {CLASS_11_SEMESTERS.map((s) => (
                              <button
                                key={s.id}
                                type="button"
                                onClick={() => selectAcademicItem(s.id)}
                                className={cn(
                                  "rounded-md py-1.5 text-center font-mono text-[11px] font-semibold transition-all cursor-pointer",
                                  selectedAcademic.id === s.id
                                    ? "bg-primary text-white shadow-xs"
                                    : "bg-white border border-slate-200 text-slate-600 hover:border-primary/40 hover:text-primary",
                                )}
                              >
                                Sem {s.semesterNumber}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Responsive Zero-Overflow Action Footer */}
                  <div className="border-t border-slate-100 px-4 sm:px-6 lg:px-7 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 bg-slate-50/50">
                    {/* Primary Enquire CTA — Full-Width on Mobile, Auto on Desktop */}
                    <button
                      type="button"
                      onClick={() =>
                        onSelectBatch({
                          track: "academic",
                          batchId: selectedAcademic.id,
                          batchLabel: selectedAcademic.title,
                          semesterId: selectedAcademic.semesterId,
                        })
                      }
                      className="sm:order-2 inline-flex h-11 sm:h-12 w-full sm:w-auto min-w-0 items-center justify-center gap-2 rounded-lg bg-primary px-4 sm:px-6 text-[13px] sm:text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(15,43,91,0.55)] hover:bg-navy-deep transition-all cursor-pointer"
                    >
                      <span>Enquire about this batch</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </button>

                    {/* Prev / Next Controls — Clean 2-col row on Mobile, compact icon pair on Desktop */}
                    <div className="sm:order-1 grid grid-cols-2 sm:flex items-center gap-2 sm:gap-1.5">
                      <button
                        type="button"
                        onClick={() => stepAcademic(-1)}
                        aria-label="Previous batch"
                        className="inline-flex h-9 sm:h-10 sm:w-10 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 sm:px-0 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        <span className="sm:hidden">Previous</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => stepAcademic(1)}
                        aria-label="Next batch"
                        className="inline-flex h-9 sm:h-10 sm:w-10 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 sm:px-0 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary transition-colors cursor-pointer"
                      >
                        <span className="sm:hidden">Next</span>
                        <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            TRACK 2: SPOKEN ENGLISH (ANIMATED 5-LEVEL FLUENCY LADDER)
           ============================================================ */}
        {activeTrack === "spoken" && (
          <div
            key="track-spoken"
            className="mt-3 flex flex-col gap-3 animate-panel-enter sm:mt-4"
          >
            <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xs sm:rounded-2xl sm:p-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 sm:text-base">Choose your speaking level</h3>
                  <p className="mt-0.5 text-xs text-slate-500">A clear path from first words to advanced fluency</p>
                </div>
                <span className="shrink-0 rounded-full bg-surface-subtle px-2.5 py-1 text-[11px] font-semibold text-primary">
                  {String(activeSpoken.levelNumber).padStart(2, "0")} / 05
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Spoken English levels"
                className="grid grid-cols-2 gap-2 sm:grid-cols-5"
              >
                {SPOKEN_LEVELS.map((level, index) => {
                  const isActive = index === activeSpokenIndex;
                  return (
                    <button
                      key={level.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSpokenIndex(index)}
                      className={cn(
                        "flex min-h-12 min-w-0 items-center gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 sm:min-h-14 sm:flex-col sm:items-start sm:justify-center sm:gap-1 sm:px-3",
                        isActive
                          ? "border-primary/30 bg-surface-mist/70 text-primary"
                          : "border-slate-200 bg-white text-slate-700 hover:border-primary/25 hover:bg-surface-subtle",
                      )}
                    >
                      <span className={cn(
                        "flex size-7 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold tabular-nums",
                        isActive ? "bg-white text-primary" : "bg-surface-subtle text-slate-500",
                      )}>
                        0{level.levelNumber}
                      </span>
                      <span className="min-w-0 text-xs font-semibold leading-tight sm:text-[13px]">
                        {level.levelNumber === 1
                          ? "Phonics"
                          : level.levelNumber === 2
                          ? "Basic"
                          : level.levelNumber === 3
                          ? "Intermediate"
                          : level.levelNumber === 4
                          ? "Upper-Intermediate"
                          : "Advanced"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Animated Spoken Level Stage Card */}
            <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-slate-200 bg-white shadow-editorial">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="flex flex-col justify-center gap-5 border-b border-slate-200 bg-surface-subtle p-4 sm:p-5 lg:col-span-5 lg:gap-6 lg:border-b-0 lg:border-r">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-primary/10 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-primary">
                      LEVEL 0{activeSpoken.levelNumber} / 05
                    </span>
                    <span className="text-xs font-medium text-slate-500">Spoken English</span>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gold-deep">
                      {activeSpoken.subtitle}
                    </p>
                    <h3 className="mt-1 font-heading text-xl font-semibold leading-tight text-slate-950 sm:text-2xl">
                      {activeSpoken.title}
                    </h3>
                    <div
                      className="mt-3 h-1.5 overflow-hidden rounded-full bg-white"
                      role="progressbar"
                      aria-label="Spoken English level progress"
                      aria-valuemin={1}
                      aria-valuemax={SPOKEN_LEVELS.length}
                      aria-valuenow={activeSpoken.levelNumber}
                    >
                      <div
                        className="h-full rounded-full bg-gold transition-all duration-300"
                        style={{ width: `${(activeSpoken.levelNumber / SPOKEN_LEVELS.length) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Right Animated Level Details */}
                <div
                  key={activeSpoken.id}
                  className="flex min-w-0 flex-col gap-4 p-4 animate-panel-enter lg:col-span-7 sm:p-5"
                >
                  <div className="space-y-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Ideal for</p>
                      <p className="mt-1 text-sm font-medium leading-relaxed text-slate-800">{activeSpoken.idealFor}</p>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                      {activeSpoken.focus}
                    </p>

                    <div>
                      <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">What you&apos;ll practise</h4>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {activeSpoken.activities.map((activity) => (
                          <div
                            key={activity}
                            className="flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 bg-surface-subtle px-3 py-2"
                          >
                            <Sparkles aria-hidden="true" className="size-3.5 shrink-0 text-gold-deep" />
                            <span className="text-xs font-semibold leading-snug text-slate-800">{activity}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-lg border border-gold/30 bg-gold-soft/50 px-3.5 py-3">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-gold-deep">Learning outcome</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-700">{activeSpoken.outcome}</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 border-t border-slate-100 pt-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="order-1 grid grid-cols-2 gap-2 sm:flex sm:items-center">
                      <button
                        type="button"
                        aria-label="Previous spoken English level"
                        onClick={() =>
                          setActiveSpokenIndex((prev) =>
                            prev === 0 ? SPOKEN_LEVELS.length - 1 : prev - 1,
                          )
                        }
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-primary/40 hover:text-primary"
                      >
                        <ArrowLeft className="size-3.5" />
                        <span>Previous</span>
                      </button>
                      <button
                        type="button"
                        aria-label="Next spoken English level"
                        onClick={() =>
                          setActiveSpokenIndex((prev) =>
                            prev === SPOKEN_LEVELS.length - 1 ? 0 : prev + 1,
                          )
                        }
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-primary/40 hover:text-primary"
                      >
                        <span>Next</span>
                        <ArrowRight className="size-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onSelectBatch({
                          track: "spoken",
                          batchId: activeSpoken.id,
                          batchLabel: `Level ${activeSpoken.levelNumber}: ${activeSpoken.title}`,
                        })
                      }
                      className="order-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-[13px] font-semibold text-white transition-colors hover:bg-navy-deep sm:w-auto"
                    >
                      <span>Enquire about this level</span>
                      <ArrowRight className="size-4 shrink-0" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            TRACK 3: SPECIAL SUBJECT BATCHES (VISUAL DUAL-CARD SHOWCASE)
           ============================================================ */}
        {activeTrack === "special" && (
          <div
            key="track-special"
            className="mt-4 animate-panel-enter grid grid-cols-1 gap-4 sm:mt-5 sm:gap-5 md:grid-cols-2"
          >
            {SPECIAL_SUBJECT_BATCHES.map((batch) => {
              const Icon =
                batch.subject === "Mathematics" ? Calculator : FlaskConical;
              return (
                <article
                  key={batch.id}
                  className="group overflow-hidden rounded-xl sm:rounded-2xl border border-slate-200 bg-white shadow-editorial flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-primary/35"
                >
                  <div>
                    <div className="flex min-h-36 flex-col justify-between gap-5 bg-primary p-4 text-white sm:min-h-40 sm:p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex size-10 items-center justify-center rounded-lg bg-white/10 text-gold">
                          <Icon className="size-5" />
                        </span>
                        <span className="rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white">
                          Standalone Offline Batch
                        </span>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-gold sm:text-xs">
                          {batch.tagline}
                        </p>
                        <h3 className="mt-0.5 font-heading text-xl font-semibold text-white sm:text-2xl">
                          {batch.title}
                        </h3>
                      </div>
                    </div>

                    <div className="p-4 sm:p-6 space-y-4">
                      <p className="text-[13.5px] sm:text-sm leading-relaxed text-slate-600">
                        {batch.focus}
                      </p>

                      <ul className="space-y-2 border-t border-slate-100 pt-3.5">
                        {batch.highlights.slice(0, 3).map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs sm:text-[13px] font-medium text-slate-700"
                          >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-primary/10 text-primary mt-0.5">
                              <Check className="h-3.5 w-3.5" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                    <button
                      type="button"
                      onClick={() =>
                        onSelectBatch({
                          track: "special",
                          batchId: batch.id,
                          batchLabel: batch.title,
                        })
                      }
                      className="inline-flex h-11 sm:h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 sm:px-5 text-[13px] sm:text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(15,43,91,0.5)] hover:bg-navy-deep transition-all cursor-pointer"
                    >
                      <span className="truncate">Enquire for {batch.title}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
