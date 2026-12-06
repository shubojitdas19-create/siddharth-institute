"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileCheck2,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  ZoomIn,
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
  CERTIFICATES,
  TESTIMONIALS,
  type CertificateCategory,
} from "@/data/achievements";
import { INSTITUTE } from "@/data/institute";

type FilterValue = "all" | CertificateCategory;

const CERT_FILTERS: { id: FilterValue; label: string; shortLabel: string }[] = [
  { id: "all", label: "All Credentials", shortLabel: "All (9)" },
  {
    id: "Institutional Registration",
    label: "Govt. Udyam MSME",
    shortLabel: "Govt. MSME",
  },
  {
    id: "Language & EdTech",
    label: "Language & AI",
    shortLabel: "Language & AI",
  },
  {
    id: "Leadership & Pedagogy",
    label: "Leadership & Pedagogy",
    shortLabel: "Leadership",
  },
  {
    id: "Inclusive Education & Wellbeing",
    label: "Inclusive Ed. & CPD",
    shortLabel: "Inclusive Ed.",
  },
];

export function ResultsPageClient() {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>("all");
  const [activeCertIndex, setActiveCertIndex] = useState<number | null>(null);
  const [activeAwardIndex, setActiveAwardIndex] = useState<number | null>(null);

  const filteredCerts =
    selectedCategory === "all"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === selectedCategory);

  const activeCert =
    activeCertIndex !== null ? filteredCerts[activeCertIndex] ?? null : null;

  const activeAward =
    activeAwardIndex !== null
      ? AWARD_CEREMONY_HIGHLIGHTS[activeAwardIndex] ?? null
      : null;

  function handleSelectCategory(cat: FilterValue) {
    setSelectedCategory(cat);
    setActiveCertIndex(null);
  }

  function stepCert(delta: number) {
    if (activeCertIndex === null || filteredCerts.length === 0) return;
    setActiveCertIndex(
      (activeCertIndex + delta + filteredCerts.length) % filteredCerts.length,
    );
  }

  function stepAward(delta: number) {
    if (activeAwardIndex === null) return;
    const total = AWARD_CEREMONY_HIGHLIGHTS.length;
    setActiveAwardIndex((activeAwardIndex + delta + total) % total);
  }

  return (
    <div className="bg-white">
      {/* 1. EDITORIAL HEADER */}
      <section className="bg-white border-b border-slate-200 pt-8 pb-12 sm:pt-12 sm:pb-16 overflow-x-clip">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-7">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-slate-500"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-primary font-semibold">
              Results &amp; Certificates
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-deep">
                <span className="h-[2px] w-5 rounded-full bg-gold" />
                <span>Hall of Fame &amp; Verified Institutional Records</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-[3.05rem] font-semibold leading-[1.09] text-slate-950">
                National Credentials, Awards &amp;{" "}
                <span className="italic text-primary">Student Honours</span>
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600 max-w-2xl">
                Inspect all <strong className="text-slate-900">9 official certificates</strong>{" "}
                earned by Siddhartha Institute for English and Centre Head{" "}
                <strong className="text-slate-900">Siddhartha Bhuimali</strong>,
                alongside highlights from our Annual Achievement Award Giving
                Ceremonies and verified parent reflections.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-2.5 sm:gap-3">
              <div className="rounded-xl border border-slate-200 bg-surface-subtle/80 p-3.5 sm:p-4">
                <p className="font-heading text-2xl font-semibold text-primary leading-none">
                  9
                </p>
                <p className="mt-1.5 text-xs font-semibold text-slate-800">
                  Official Certificates
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Viewable previews &amp; PDFs
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-surface-subtle/80 p-3.5 sm:p-4">
                <p className="font-heading text-2xl font-semibold text-primary leading-none">
                  8
                </p>
                <p className="mt-1.5 text-xs font-semibold text-slate-800">
                  NCERT / Google / DIKSHA
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  National educator credentials
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-surface-subtle/80 p-3.5 sm:p-4">
                <p className="font-mono text-xs sm:text-[13px] font-bold text-primary leading-tight">
                  {INSTITUTE.udyamNumber}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-slate-800">
                  Govt. MSME Udyam
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Verified Govt. of India reg.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-surface-subtle/80 p-3.5 sm:p-4">
                <p className="font-heading text-2xl font-semibold text-primary leading-none">
                  5.0 ★
                </p>
                <p className="mt-1.5 text-xs font-semibold text-slate-800">
                  Google Community Rating
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  20+ verified parent reviews
                </p>
              </div>
            </div>
          </div>

          {/* Quick Section Anchors */}
          <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-2 pt-1">
            <a
              href="#certificates"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 sm:px-4 text-xs font-semibold text-white hover:bg-navy-deep transition-colors"
            >
              <FileCheck2 className="h-3.5 w-3.5 text-gold shrink-0" />
              <span className="truncate">9 Certificates</span>
            </a>
            <a
              href="#awards"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 sm:px-4 text-xs font-semibold text-primary hover:border-primary hover:bg-surface-mist/40 transition-colors"
            >
              <Trophy className="h-3.5 w-3.5 text-gold-deep shrink-0" />
              <span className="truncate">Award Stage</span>
            </a>
            <a
              href="#testimonials"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 sm:px-4 text-xs font-semibold text-primary hover:border-primary hover:bg-surface-mist/40 transition-colors"
            >
              <Star className="h-3.5 w-3.5 text-gold-deep shrink-0" />
              <span className="truncate">Voices</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. ALL 9 OFFICIAL CERTIFICATES & GOVERNMENT REGISTRATION */}
      <section
        id="certificates"
        className="bg-surface-subtle border-b border-slate-200 py-14 sm:py-18 lg:py-22 overflow-x-clip"
      >
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
                <span className="h-[2px] w-5 rounded-full bg-gold" />
                <span>Complete Verified Archive (9 / 9)</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[2.45rem] font-semibold leading-[1.12] text-slate-950">
                Official Certificates &amp;{" "}
                <span className="italic text-primary">
                  National Credentials
                </span>
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Click any document preview to inspect it in high resolution, or
                open the original PDF directly in a new tab.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 self-start lg:self-auto">
              <ShieldCheck className="h-4 w-4 text-gold-deep shrink-0" />
              <span>
                Showing{" "}
                <strong className="text-primary">{filteredCerts.length}</strong>{" "}
                of {CERTIFICATES.length} verified records
              </span>
            </div>
          </div>

          {/* Mobile-safe Zero-Clip Category Filter Grid */}
          <div
            role="tablist"
            aria-label="Filter certificates by category"
            className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2"
          >
            {CERT_FILTERS.map((filter) => {
              const count =
                filter.id === "all"
                  ? CERTIFICATES.length
                  : CERTIFICATES.filter((c) => c.category === filter.id).length;
              const active = selectedCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectCategory(filter.id)}
                  className={`inline-flex h-10 items-center justify-center sm:justify-start gap-2 rounded-lg border px-3 sm:px-4 text-xs font-semibold transition-all ${
                    active
                      ? "border-primary bg-primary text-white shadow-sm"
                      : "border-slate-200 bg-white text-slate-700 hover:border-primary/40 hover:text-primary"
                  }`}
                >
                  <span className="truncate">{filter.shortLabel}</span>
                  <span
                    className={`font-mono text-[10.5px] px-1.5 py-0.5 rounded ${
                      active
                        ? "bg-white/15 text-gold"
                        : "bg-surface-subtle text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Certificates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredCerts.map((cert, idx) => (
              <article
                key={cert.id}
                className="card-scholarly flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                {/* Real Extracted PNG Preview Window */}
                <button
                  type="button"
                  onClick={() => setActiveCertIndex(idx)}
                  className="group relative block w-full overflow-hidden border-b border-slate-200 bg-slate-100/90 aspect-[16/11] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
                  aria-label={`Inspect ${cert.title}`}
                >
                  <img
                    src={cert.previewImageUrl}
                    alt={cert.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="rounded-md bg-primary/95 px-2.5 py-1 text-[10.5px] font-semibold text-gold shadow-sm">
                      {cert.category === "Institutional Registration"
                        ? "Govt. Udyam MSME"
                        : cert.category}
                    </span>
                  </div>
                  <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white/95 text-primary shadow-sm border border-slate-200 group-hover:bg-primary group-hover:text-white transition-colors">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </button>

                {/* Certificate Metadata & Actions */}
                <div className="flex flex-1 flex-col p-5 space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-slate-500">
                      <span className="font-mono text-gold-deep font-semibold">
                        {cert.credentialCode ?? cert.date}
                      </span>
                      {cert.durationOrScore && (
                        <>
                          <span className="text-slate-300">•</span>
                          <span className="text-slate-600 font-semibold">
                            {cert.durationOrScore}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="font-heading text-lg font-semibold leading-snug text-slate-950">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-semibold text-primary">
                      {cert.issuer}
                    </p>
                  </div>

                  <p className="text-xs leading-relaxed text-slate-600 flex-1">
                    {cert.summary}
                  </p>

                  <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveCertIndex(idx)}
                      className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-semibold text-white hover:bg-navy-deep transition-colors"
                    >
                      <ZoomIn className="h-3.5 w-3.5 text-gold" />
                      <span>Inspect</span>
                    </button>
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-primary hover:border-primary hover:bg-surface-mist/40 transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Open PDF</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ANNUAL ACHIEVEMENT AWARD CEREMONY SHOWCASE */}
      <section
        id="awards"
        className="bg-white border-b border-slate-200 py-14 sm:py-18 lg:py-22 overflow-x-clip"
      >
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
                <span className="h-[2px] w-5 rounded-full bg-gold" />
                <span>Annual Achievement Award Giving Ceremony</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[2.4rem] font-semibold leading-[1.12] text-slate-950">
                Celebrating Hard Work &amp;{" "}
                <span className="italic text-primary">Stage Recognition</span>
              </h2>
            </div>

            <Link
              href="/gallery"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-primary hover:border-primary hover:bg-surface-mist/40 transition-colors self-start sm:self-auto"
            >
              <span>Explore Full Photo &amp; Video Gallery</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {AWARD_CEREMONY_HIGHLIGHTS.map((highlight, idx) => (
              <button
                key={highlight.id}
                type="button"
                onClick={() => setActiveAwardIndex(idx)}
                className="group text-left overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-editorial transition-all focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                  <img
                    src={highlight.imageUrl}
                    alt={highlight.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-md bg-primary/90 backdrop-blur-sm px-2.5 py-1 text-[10.5px] font-semibold text-gold border border-white/15">
                    {highlight.subtitle}
                  </span>
                  <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-primary">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </div>
                <div className="p-5 space-y-1.5">
                  <h3 className="font-heading text-lg font-semibold text-slate-950 group-hover:text-primary transition-colors">
                    {highlight.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
                    {highlight.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PARENT & STUDENT TESTIMONIALS */}
      <section
        id="testimonials"
        className="bg-surface-subtle border-b border-slate-200 py-14 sm:py-18 lg:py-22 overflow-x-clip"
      >
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
              <span className="h-[2px] w-5 rounded-full bg-gold" />
              <span>Community Trust · 5.0 ★ Rated in Falakata</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[2.4rem] font-semibold leading-[1.12] text-slate-950">
              Stories from Our{" "}
              <span className="italic text-primary">
                Parents &amp; Students
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 flex flex-col justify-between space-y-4 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md bg-gold-soft px-2.5 py-1 text-[11px] font-semibold text-gold-deep">
                      <Sparkles className="h-3 w-3" />
                      <span>{item.batchContext}</span>
                    </span>
                    <div
                      className="flex items-center gap-0.5 text-gold"
                      aria-label="5 out of 5 stars"
                    >
                      {[0, 1, 2, 3, 4].map((s) => (
                        <Star
                          key={s}
                          className="h-3.5 w-3.5 fill-current"
                        />
                      ))}
                    </div>
                  </div>

                  <blockquote className="flex items-start gap-2.5">
                    <Quote className="h-4 w-4 text-gold shrink-0 mt-1" />
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-700">
                      {item.quote}
                    </p>
                  </blockquote>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <div className="rounded-lg bg-surface-subtle/90 px-3 py-2 flex items-center gap-2 text-xs font-semibold text-primary">
                    <CheckCircle2 className="h-3.5 w-3.5 text-gold-deep shrink-0" />
                    <span>{item.outcome}</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-950">
                      {item.name}
                    </p>
                    <p className="text-xs text-slate-500">{item.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA BANNER */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-primary text-white p-6 sm:p-10 shadow-editorial flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                <Award className="h-4 w-4" />
                <span>2026–27 Offline Admissions Open</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold leading-tight text-white">
                Give Your Ward the{" "}
                <span className="italic text-gold">
                  Advance English Advantage
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-white/80">
                Join our structured Classes 1–12 academic batches, 5-Level Spoken
                English ladder, or Special Math &amp; Science batches in Subhash
                Pally, Falakata.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <Link
                href="/#admissions"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gold px-6 text-sm font-bold text-slate-950 hover:bg-gold/90 transition-colors"
              >
                <span>Enquire for Admission</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
              >
                <span>About &amp; Faculty</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATE ZOOM MODAL WITH PREV / NEXT */}
      <Dialog
        open={activeCert !== null}
        onOpenChange={(open) => {
          if (!open) setActiveCertIndex(null);
        }}
      >
        <DialogContent className="sm:max-w-3xl rounded-xl p-0 overflow-hidden border border-slate-200 bg-white">
          {activeCert && (
            <>
              <DialogHeader className="px-5 py-4 border-b border-slate-200 bg-surface-subtle text-left pr-12">
                <DialogTitle className="font-heading text-lg font-semibold text-slate-950 normal-case tracking-normal leading-snug">
                  {activeCert.title}
                </DialogTitle>
                <DialogDescription className="text-xs text-slate-600 mt-0.5">
                  {activeCert.issuer} · {activeCert.date}
                </DialogDescription>
              </DialogHeader>

              <div className="p-4 sm:p-5 bg-slate-100 max-h-[64vh] overflow-y-auto flex justify-center">
                <img
                  src={activeCert.previewImageUrl}
                  alt={activeCert.title}
                  referrerPolicy="no-referrer"
                  className={`rounded-lg border border-slate-200 bg-white shadow-sm ${
                    activeCert.orientation === "portrait"
                      ? "w-full max-w-md"
                      : "w-full max-w-2xl"
                  }`}
                />
              </div>

              <div className="px-5 py-3.5 border-t border-slate-200 bg-white space-y-3">
                <p className="text-xs text-slate-600 leading-relaxed">
                  {activeCert.summary}
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
                  <div className="grid grid-cols-2 sm:flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepCert(-1)}
                      className="inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary transition-colors"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => stepCert(1)}
                      className="inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary transition-colors"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  <a
                    href={activeCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-semibold text-white hover:bg-navy-deep transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-gold" />
                    <span>Open Original PDF</span>
                  </a>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* AWARD CEREMONY PHOTO LIGHTBOX */}
      <Dialog
        open={activeAward !== null}
        onOpenChange={(open) => {
          if (!open) setActiveAwardIndex(null);
        }}
      >
        <DialogContent className="sm:max-w-3xl rounded-xl p-0 overflow-hidden border border-slate-200 bg-white">
          {activeAward && (
            <>
              <DialogHeader className="px-5 py-4 border-b border-slate-200 bg-surface-subtle text-left pr-12">
                <DialogTitle className="font-heading text-lg font-semibold text-slate-950 normal-case tracking-normal">
                  {activeAward.title}
                </DialogTitle>
                <DialogDescription className="text-xs text-slate-600 mt-0.5">
                  {activeAward.subtitle}
                </DialogDescription>
              </DialogHeader>
              <div className="bg-slate-950 flex items-center justify-center max-h-[65vh] overflow-hidden">
                <img
                  src={activeAward.imageUrl}
                  alt={activeAward.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[65vh] w-full object-contain"
                />
              </div>
              <div className="px-5 py-3.5 border-t border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-slate-600 leading-relaxed">
                  {activeAward.caption}
                </p>
                <div className="grid grid-cols-2 sm:flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => stepAward(-1)}
                    className="inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => stepAward(1)}
                    className="inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary transition-colors"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
