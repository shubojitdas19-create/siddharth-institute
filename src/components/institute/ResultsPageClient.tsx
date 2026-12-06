"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  GraduationCap,
  Printer,
  Quote,
  Search,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AWARD_CEREMONY_HIGHLIGHTS,
  STUDENT_RESULTS,
  TESTIMONIALS,
  type StudentResultRecord,
} from "@/data/achievements";
import { DIRECTOR_PROFILE, INSTITUTE } from "@/data/institute";
import { cn } from "@/lib/utils";
import { MotionReveal } from "./MotionReveal";

type ExamFilter = "All" | StudentResultRecord["examType"];

const EXAM_FILTERS: ExamFilter[] = ["All", "Academic", "Semester", "Spoken"];

export function ResultsPageClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [examFilter, setExamFilter] = useState<ExamFilter>("All");
  const [marksheetTarget, setMarksheetTarget] =
    useState<StudentResultRecord | null>(null);
  const [certificateTarget, setCertificateTarget] =
    useState<StudentResultRecord | null>(null);

  const filteredResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STUDENT_RESULTS.filter((rec) => {
      const matchesType = examFilter === "All" || rec.examType === examFilter;
      if (!matchesType) return false;
      if (!q) return true;
      return (
        rec.rollNo.toLowerCase().includes(q) ||
        rec.studentName.toLowerCase().includes(q) ||
        rec.batch.toLowerCase().includes(q) ||
        rec.examTitle.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, examFilter]);

  function handlePrintDocument() {
    if (typeof window !== "undefined") {
      window.print();
    }
  }

  return (
    <div className="bg-white">
      {/* 1. COMPACT EDITORIAL HEADER */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-surface-subtle/70 to-white py-5 sm:py-7">
        <div className="site-container space-y-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-slate-500"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span className="text-slate-300">/</span>
            <span className="font-semibold text-primary">Results</span>
          </nav>

          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="space-y-1.5 sm:space-y-2">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-deep sm:text-xs">
                <span className="h-[2px] w-4 rounded-full bg-gold" />
                <span>Published Exam Results · Portal Preview</span>
              </div>
              <h1 className="font-heading text-[1.75rem] font-semibold leading-[1.12] text-slate-950 sm:text-4xl lg:text-[2.65rem]">
                Student Results &amp;{" "}
                <span className="italic text-primary">Marksheets</span>
              </h1>
              <p className="max-w-2xl text-[13px] leading-relaxed text-slate-600 sm:text-sm">
                Search by Roll Number or Student Name to view published exam
                marks, download marksheets, and inspect merit certificates.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sample Mockup Records</span>
              </span>
              <Link
                href="/about#certificates"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-primary/40"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                <span>Institute Certificates</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STUDENT RESULT SEARCH & PUBLISHED RECORDS */}
      <section className="border-b border-slate-200 bg-surface-subtle/60 py-6 sm:py-9">
        <div className="site-container space-y-5">
          {/* Search & Filter Panel */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 space-y-3.5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Roll No. (e.g. SIE-2026-101) or Student Name..."
                  aria-label="Search student results by roll number or name"
                  className="h-10.5 w-full rounded-xl border border-slate-200 bg-surface-subtle/50 pr-3 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div
                role="tablist"
                aria-label="Filter results by exam category"
                className="flex flex-wrap items-center gap-2"
              >
                {EXAM_FILTERS.map((filter) => {
                  const active = examFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setExamFilter(filter)}
                      className={cn(
                        "shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                        active
                          ? "border-primary bg-primary text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:border-primary/40 hover:text-primary",
                      )}
                    >
                      {filter === "All" ? "All Exams" : filter}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Sample Roll Chips */}
            <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
              <span className="text-[11px] font-semibold text-slate-500">
                Quick Try:
              </span>
              {STUDENT_RESULTS.slice(0, 4).map((rec) => (
                <button
                  key={rec.id}
                  type="button"
                  onClick={() => {
                    setExamFilter("All");
                    setSearchQuery(rec.rollNo);
                  }}
                  className="cursor-pointer rounded-md border border-slate-200 bg-surface-subtle px-2.5 py-1 font-mono text-[11px] font-semibold text-primary transition-colors hover:border-primary hover:bg-surface-mist"
                >
                  {rec.rollNo}
                </button>
              ))}
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="ml-auto cursor-pointer text-xs font-semibold text-slate-500 hover:text-primary"
                >
                  Clear Search
                </button>
              )}
            </div>
          </div>

          {/* Results Grid */}
          {filteredResults.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
              <p className="font-heading text-lg font-semibold text-slate-900">
                No matching student result found
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Try searching one of the sample roll numbers like{" "}
                <span className="font-mono font-semibold text-primary">
                  SIE-2026-101
                </span>
                .
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setExamFilter("All");
                }}
                className="mt-4 inline-flex h-9 cursor-pointer items-center rounded-lg bg-primary px-4 text-xs font-semibold text-white hover:bg-navy-deep"
              >
                Show All Published Results
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredResults.map((rec) => (
                <article
                  key={rec.id}
                  className="card-scholarly flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 hover:border-primary/35"
                >
                  <div className="space-y-3.5">
                    {/* Top Meta */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-surface-mist px-2.5 py-1 font-mono text-[11px] font-bold text-primary">
                        {rec.rollNo}
                      </span>
                      <span className="rounded-md bg-gold-soft px-2.5 py-1 text-[11px] font-semibold text-gold-deep">
                        {rec.examType}
                      </span>
                    </div>

                    {/* Student Name & Exam */}
                    <div>
                      <h2 className="font-heading text-xl font-semibold leading-snug text-slate-950">
                        {rec.studentName}
                      </h2>
                      <p className="mt-0.5 text-xs font-semibold text-primary">
                        {rec.batch}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {rec.examTitle} · {rec.publishedDate}
                      </p>
                    </div>

                    {/* Score Summary Strip */}
                    <div className="grid grid-cols-2 gap-2.5 rounded-xl border border-slate-200 bg-surface-subtle/70 p-3">
                      <div>
                        <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">
                          Score
                        </p>
                        <p className="font-heading text-2xl font-semibold text-primary">
                          {rec.percentage}%
                        </p>
                      </div>
                      <div>
                        <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">
                          Grade
                        </p>
                        <p className="mt-1 text-xs font-bold text-emerald-800">
                          {rec.grade}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-slate-600">
                          {rec.rankOrRemark}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3.5">
                    <button
                      type="button"
                      onClick={() => setMarksheetTarget(rec)}
                      className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-semibold text-white transition-colors hover:bg-navy-deep"
                    >
                      <FileSpreadsheet
                        className="h-3.5 w-3.5 text-gold"
                        aria-hidden="true"
                      />
                      <span>Marksheet</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCertificateTarget(rec)}
                      className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:border-primary hover:text-primary"
                    >
                      <Award
                        className="h-3.5 w-3.5 text-gold-deep"
                        aria-hidden="true"
                      />
                      <span>Certificate</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. ANNUAL AWARD CEREMONY HIGHLIGHTS */}
      <MotionReveal>
      <section className="border-b border-slate-200 bg-white py-7 sm:py-9">
        <div className="site-container space-y-5">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Annual Achievement Awards</span>
              </div>
              <h2 className="font-heading text-2xl font-semibold text-slate-950 sm:text-3xl">
                Celebrating Top{" "}
                <span className="italic text-primary">Performers</span>
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-gold-deep transition-colors"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {AWARD_CEREMONY_HIGHLIGHTS.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs sm:rounded-2xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_20%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                </div>
                <div className="p-3 sm:p-4">
                  <h3 className="line-clamp-2 font-heading text-xs font-semibold leading-snug text-slate-950 sm:text-sm">
                    {item.title}
                  </h3>
                  <p className="mt-1 hidden line-clamp-2 text-[11.5px] leading-relaxed text-slate-600 sm:block">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      </MotionReveal>

      {/* 4. PARENT & STUDENT FEEDBACK */}
      <MotionReveal>
      <section className="bg-surface-subtle/60 py-7 sm:py-9">
        <div className="site-container space-y-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Parent &amp; Student Voices</span>
            </div>
            <h2 className="font-heading text-2xl font-semibold text-slate-950 sm:text-3xl">
              Trusted by{" "}
              <span className="italic text-primary">Falakata Families</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3"
              >
                <div className="space-y-2.5">
                  <Quote className="h-4 w-4 text-gold" aria-hidden="true" />
                  <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <div>
                    <p className="text-xs font-bold text-slate-950 sm:text-sm">
                      {t.name}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {t.role} · {t.batchContext}
                    </p>
                  </div>
                  <span className="rounded-md bg-gold-soft px-2.5 py-1 text-[10.5px] font-semibold text-gold-deep">
                    {t.outcome}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
      </MotionReveal>

      {/* MARKSHEET MODAL */}
      <Dialog
        open={marksheetTarget !== null}
        onOpenChange={(open) => {
          if (!open) setMarksheetTarget(null);
        }}
      >
        <DialogContent className="flex max-h-[90dvh] flex-col gap-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 sm:max-w-xl">
          {marksheetTarget && (
            <>
              <DialogHeader className="shrink-0 border-b border-slate-200 bg-surface-subtle px-5 py-4 pr-12 text-left">
                <div className="flex items-center gap-2.5">
                  <img
                    src={INSTITUTE.logoPath}
                    alt="Siddhartha Institute crest"
                    className="h-8 w-8 shrink-0 object-contain"
                  />
                  <div>
                    <DialogTitle className="font-heading text-base font-semibold normal-case tracking-normal text-slate-950 sm:text-lg">
                      Official Marksheet Preview
                    </DialogTitle>
                    <DialogDescription className="text-[11px] text-slate-600">
                      {INSTITUTE.brandTitle} · {INSTITUTE.contact.shortAddress}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5">
                <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-surface-subtle/60 p-3.5 text-xs">
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase text-slate-500">
                      Student Name
                    </p>
                    <p className="mt-0.5 font-bold text-slate-950">
                      {marksheetTarget.studentName}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase text-slate-500">
                      Roll Number
                    </p>
                    <p className="mt-0.5 font-mono font-bold text-primary">
                      {marksheetTarget.rollNo}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase text-slate-500">
                      Batch
                    </p>
                    <p className="mt-0.5 font-semibold text-slate-800">
                      {marksheetTarget.batch}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase text-slate-500">
                      Examination
                    </p>
                    <p className="mt-0.5 font-semibold text-slate-800">
                      {marksheetTarget.examTitle}
                    </p>
                  </div>
                </div>

                {/* Marks Table */}
                <div className="overflow-hidden rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-primary text-white">
                      <tr>
                        <th className="px-3.5 py-2.5 font-semibold">
                          Module / Skill
                        </th>
                        <th className="px-2.5 py-2.5 text-center font-semibold">
                          Max
                        </th>
                        <th className="px-2.5 py-2.5 text-center font-semibold">
                          Marks
                        </th>
                        <th className="px-3 py-2.5 text-right font-semibold">
                          Grade
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {marksheetTarget.subjects.map((sub) => (
                        <tr key={sub.subject}>
                          <td className="px-3.5 py-2.5 font-medium text-slate-800">
                            {sub.subject}
                          </td>
                          <td className="px-2.5 py-2.5 text-center font-mono text-slate-500">
                            {sub.maxMarks}
                          </td>
                          <td className="px-2.5 py-2.5 text-center font-mono font-bold text-slate-950">
                            {sub.obtained}
                          </td>
                          <td className="px-3 py-2.5 text-right font-semibold text-primary">
                            {sub.grade}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="border-t border-slate-200 bg-surface-subtle font-bold text-slate-950">
                      <tr>
                        <td className="px-3.5 py-2.5">Total Score</td>
                        <td className="px-2.5 py-2.5 text-center font-mono">
                          100
                        </td>
                        <td className="px-2.5 py-2.5 text-center font-mono text-primary">
                          {marksheetTarget.percentage}
                        </td>
                        <td className="px-3 py-2.5 text-right text-emerald-800">
                          {marksheetTarget.percentage}%
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                <div className="flex items-center justify-between gap-3 pt-1 text-xs text-slate-500">
                  <span>Published: {marksheetTarget.publishedDate}</span>
                  <span className="font-semibold text-slate-800">
                    Signed: {DIRECTOR_PROFILE.name} (Principal)
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 items-center justify-between gap-2 border-t border-slate-200 bg-white px-5 py-3">
                <span className="text-[11px] font-medium text-slate-500">
                  Sample Mockup Preview
                </span>
                <button
                  type="button"
                  onClick={handlePrintDocument}
                  className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-semibold text-white hover:bg-navy-deep"
                >
                  <Printer className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* STUDENT CERTIFICATE MODAL */}
      <Dialog
        open={certificateTarget !== null}
        onOpenChange={(open) => {
          if (!open) setCertificateTarget(null);
        }}
      >
        <DialogContent className="flex max-h-[90dvh] flex-col gap-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 sm:max-w-xl">
          {certificateTarget && (
            <>
              <DialogHeader className="shrink-0 border-b border-slate-200 bg-surface-subtle px-5 py-3.5 pr-12 text-left">
                <DialogTitle className="font-heading text-base font-semibold normal-case tracking-normal text-slate-950">
                  Certificate of Achievement
                </DialogTitle>
                <DialogDescription className="text-xs text-slate-600">
                  {certificateTarget.rollNo} · {certificateTarget.batch}
                </DialogDescription>
              </DialogHeader>

              <div className="min-h-0 flex-1 overflow-y-auto p-5">
                <div className="rounded-xl border-2 border-gold/60 bg-gradient-to-b from-gold-soft/35 to-white p-6 text-center space-y-4">
                  <img
                    src={INSTITUTE.logoPath}
                    alt="Siddhartha Institute crest"
                    className="mx-auto h-12 w-12 object-contain"
                  />
                  <div className="space-y-1">
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-gold-deep">
                      {INSTITUTE.brandTitle}
                    </p>
                    <h3 className="font-heading text-2xl font-semibold text-primary">
                      Certificate of Merit
                    </h3>
                  </div>

                  <p className="text-xs text-slate-600">
                    This is proudly presented to
                  </p>
                  <p className="font-heading text-2xl font-bold text-slate-950">
                    {certificateTarget.studentName}
                  </p>
                  <p className="mx-auto max-w-md text-xs leading-relaxed text-slate-700">
                    of <strong>{certificateTarget.batch}</strong> (Roll No.{" "}
                    <span className="font-mono font-semibold text-primary">
                      {certificateTarget.rollNo}
                    </span>
                    ) for securing <strong>{certificateTarget.percentage}%</strong>{" "}
                    ({certificateTarget.grade}) in{" "}
                    <strong>{certificateTarget.examTitle}</strong>.
                  </p>

                  <div className="flex items-center justify-between border-t border-gold/30 pt-4 text-[11px] text-slate-600">
                    <span>Date: {certificateTarget.publishedDate}</span>
                    <span className="font-semibold text-primary">
                      {DIRECTOR_PROFILE.name}, Principal
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center justify-between gap-2 border-t border-slate-200 bg-white px-5 py-3">
                <span className="text-[11px] font-medium text-slate-500">
                  Sample Certificate Preview
                </span>
                <button
                  type="button"
                  onClick={handlePrintDocument}
                  className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-semibold text-white hover:bg-navy-deep"
                >
                  <Download className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
