"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  ExternalLink,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Quote,
  ShieldCheck,
  ZoomIn,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DIRECTOR_PROFILE, INSTITUTE } from "@/data/institute";
import {
  AWARD_CEREMONY_HIGHLIGHTS,
  CERTIFICATES,
  type CertificateCategory,
} from "@/data/achievements";
import { cn } from "@/lib/utils";
import { MotionReveal } from "./MotionReveal";

const CERT_CATEGORIES: ("All" | CertificateCategory)[] = [
  "All",
  "Institutional Registration",
  "Language & EdTech",
  "Leadership & Pedagogy",
  "Inclusive Education & Wellbeing",
];

export function AboutPageClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | CertificateCategory
  >("All");
  const [activeCertIndex, setActiveCertIndex] = useState<number | null>(null);

  const filteredCertificates = useMemo(() => {
    if (selectedCategory === "All") return CERTIFICATES;
    return CERTIFICATES.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  const activeCert =
    activeCertIndex !== null ? filteredCertificates[activeCertIndex] : null;

  function stepCert(delta: number) {
    if (activeCertIndex === null || filteredCertificates.length === 0) return;
    setActiveCertIndex(
      (activeCertIndex + delta + filteredCertificates.length) %
        filteredCertificates.length,
    );
  }

  return (
    <div className="bg-white">
      {/* 1. PRINCIPAL PROFILE & ACADEMIC PEDIGREE */}
      <section className="border-b border-slate-200 bg-white section-padding-compact">
        <div className="site-container">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 text-xs font-medium text-slate-500"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span className="text-slate-300">/</span>
            <span className="font-semibold text-primary">
              About &amp; Principal
            </span>
          </nav>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Portrait, Key Metrics & Direct Contact */}
            <div className="space-y-4 lg:col-span-5">
              <div className="group relative aspect-[4/3.6] overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-editorial">
                <img
                  src={DIRECTOR_PROFILE.photoStageAction}
                  alt="Siddhartha Bhuimali, Founder and Principal Educator of Siddhartha Institute for English"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_18%] transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span className="rounded-md border border-white/15 bg-primary/95 px-2.5 py-1 text-[11px] font-bold text-gold backdrop-blur-md">
                    {DIRECTOR_PROFILE.experienceYears}+ YEARS EXPERIENCE
                  </span>
                  <span className="rounded-md border border-white/15 bg-slate-950/65 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                    Est. {INSTITUTE.establishedYear}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                    Founder &amp; Principal Educator
                  </p>
                  <h1 className="mt-0.5 font-heading text-2xl font-semibold leading-tight text-white sm:text-3xl">
                    {DIRECTOR_PROFILE.name}
                  </h1>
                  <p className="mt-1 text-xs text-white/85">
                    B.A. English (Hons) · D.El.Ed. · CIET-NCERT &amp; Google
                    Certified
                  </p>
                </div>
              </div>

              {/* 4 Key Stats */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2">
                {INSTITUTE.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-slate-200 bg-surface-subtle/80 px-3.5 py-3"
                  >
                    <p className="font-heading text-xl font-semibold leading-none text-primary">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-[11px] font-semibold leading-snug text-slate-700">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Direct Contact */}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <a
                  href={`tel:${INSTITUTE.contact.phoneRaw}`}
                  className="inline-flex h-10.5 items-center justify-center gap-2 rounded-lg bg-primary px-3.5 text-xs font-semibold text-white transition-colors hover:bg-navy-deep"
                >
                  <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>{INSTITUTE.contact.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${INSTITUTE.contact.email}`}
                  className="inline-flex h-10.5 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-primary transition-colors hover:border-primary hover:bg-surface-mist/40"
                >
                  <Mail
                    className="h-3.5 w-3.5 shrink-0 text-gold-deep"
                    aria-hidden="true"
                  />
                  <span>Email Principal</span>
                </a>
              </div>
            </div>

            {/* Right Column: Biography, Quote, Qualifications & Languages */}
            <div className="space-y-6 lg:col-span-7">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
                  <span className="h-[2px] w-5 rounded-full bg-gold" />
                  <span>Principal Profile · Subhash Pally, Falakata</span>
                </div>
                <h2 className="font-heading text-2xl font-semibold leading-[1.12] text-slate-950 sm:text-3xl lg:text-[2.4rem]">
                  Meet Our Founder &amp;{" "}
                  <span className="italic text-primary">Principal</span>
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 sm:text-[15.5px]">
                  {DIRECTOR_PROFILE.bioSummary}
                </p>
              </div>

              <blockquote className="flex items-start gap-3 rounded-xl border border-primary/15 bg-surface-subtle/60 px-5 py-4">
                <Quote
                  className="mt-0.5 h-5 w-5 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <p className="text-xs italic leading-relaxed text-slate-700 sm:text-sm">
                  &ldquo;{DIRECTOR_PROFILE.quote}&rdquo;
                </p>
              </blockquote>

              {/* Academic Qualifications */}
              <div className="space-y-3">
                <h3 className="font-heading text-lg font-semibold text-slate-950 sm:text-xl">
                  Academic Qualifications &amp; Credentials
                </h3>
                <div className="space-y-2.5">
                  {DIRECTOR_PROFILE.education.map((edu, idx) => (
                    <div
                      key={edu.degree}
                      className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-mist text-primary">
                        {idx === 0 ? (
                          <GraduationCap className="h-4.5 w-4.5" />
                        ) : idx === 1 ? (
                          <BookOpen className="h-4.5 w-4.5" />
                        ) : (
                          <Award className="h-4.5 w-4.5" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <p className="text-sm font-bold text-slate-950">
                            {edu.degree}
                          </p>
                          <span className="rounded-md bg-gold-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-gold-deep">
                            {edu.years}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {edu.institutions}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages & Institutional Registration Summary */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-surface-subtle/60 p-4">
                  <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
                    <Globe className="h-3.5 w-3.5 text-primary" />
                    <span>Classroom Languages</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {DIRECTOR_PROFILE.languages.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-surface-subtle/60 p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
                    <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                    <span>ISO &amp; Govt. Registrations</span>
                  </div>
                  <p className="font-mono text-xs font-bold text-primary">
                    {INSTITUTE.isoStandard} · {INSTITUTE.isoNumber}
                  </p>
                  <p className="mt-1 font-mono text-xs font-semibold text-slate-700">
                    MSME: {INSTITUTE.udyamNumber}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRINCIPAL'S ACHIEVEMENTS & AWARD MOMENTS */}
      <MotionReveal>
      <section className="border-b border-slate-200 bg-surface-subtle section-padding-compact">
        <div className="site-container space-y-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
                <span className="h-[2px] w-5 rounded-full bg-gold" />
                <span>Achievements &amp; Recognition</span>
              </div>
              <h2 className="font-heading text-2xl font-semibold leading-tight text-slate-950 sm:text-3xl">
                Classroom Milestones &amp;{" "}
                <span className="italic text-primary">Student Honours</span>
              </h2>
            </div>
            <Link
              href="/results"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-gold-deep transition-colors"
            >
              <span>View Student Results &amp; Testimonials</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AWARD_CEREMONY_HIGHLIGHTS.map((item) => (
              <div
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-editorial"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <span className="absolute top-2.5 left-2.5 rounded-md border border-white/15 bg-primary/90 px-2 py-0.5 text-[10px] font-semibold text-gold backdrop-blur-sm">
                    {item.subtitle}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-heading text-base font-semibold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      </MotionReveal>

      {/* 3. ALL 9 OFFICIAL CERTIFICATES & CREDENTIALS */}
      <MotionReveal>
      <section
        id="certificates"
        className="border-b border-slate-200 bg-white section-padding-compact"
      >
        <div className="site-container space-y-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
                <span className="h-[2px] w-5 rounded-full bg-gold" />
                <span>Verified Official Records ({CERTIFICATES.length})</span>
              </div>
              <h2 className="font-heading text-2xl font-semibold leading-tight text-slate-950 sm:text-3xl">
                Certificates &amp;{" "}
                <span className="italic text-primary">
                  National Certifications
                </span>
              </h2>
              <p className="max-w-2xl text-sm text-slate-600">
                Inspect our ISO 9001:2026 Quality Management System certificate,
                Government MSME Udyam registration, and all 8 national
                certifications earned by Siddhartha Bhuimali.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter certificates by category"
              className="flex flex-wrap gap-1.5"
            >
              {CERT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedCategory(category);
                      setActiveCertIndex(null);
                    }}
                    className={cn(
                      "cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors",
                      active
                        ? "border-primary bg-primary text-white"
                        : "border-slate-200 bg-surface-subtle text-slate-700 hover:border-primary/40 hover:text-primary",
                    )}
                  >
                    {category === "All"
                      ? `All (${CERTIFICATES.length})`
                      : category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCertificates.map((cert, idx) => (
              <article
                key={cert.id}
                className="card-scholarly flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setActiveCertIndex(idx)}
                  aria-label={`Inspect ${cert.title}`}
                  className="group relative aspect-[16/11] w-full cursor-pointer overflow-hidden border-b border-slate-200 bg-slate-100/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                >
                  <img
                    src={cert.previewImageUrl}
                    alt={cert.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 rounded-md bg-primary/95 px-2.5 py-1 text-[10.5px] font-semibold text-gold shadow-sm">
                    {cert.category === "Institutional Registration"
                      ? "Govt. Udyam MSME"
                      : cert.category}
                  </span>
                  <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white/95 text-primary shadow-sm transition-colors group-hover:bg-primary group-hover:text-white">
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between gap-3 p-4 sm:p-5">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-gold-deep">
                      <span>{cert.date}</span>
                      {cert.durationOrScore && (
                        <span className="truncate text-slate-500">
                          {cert.durationOrScore}
                        </span>
                      )}
                    </div>
                    <h3 className="font-heading text-base font-semibold leading-snug text-slate-950">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-medium text-slate-600">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    <button
                      type="button"
                      onClick={() => setActiveCertIndex(idx)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-primary hover:text-gold-deep transition-colors"
                    >
                      <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Preview</span>
                    </button>
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-surface-subtle px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-primary hover:text-primary transition-colors"
                    >
                      <ExternalLink
                        className="h-3.5 w-3.5 text-gold-deep"
                        aria-hidden="true"
                      />
                      <span>Open PDF</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      </MotionReveal>

      {/* 4. CAMPUS VISIT & ADMISSIONS CTA */}
      <section className="bg-white section-padding-compact">
        <div className="site-container">
          <div className="rounded-2xl bg-primary p-6 text-white shadow-editorial sm:p-9 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="space-y-2.5 lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  <span>Visit Our Falakata Campus</span>
                </div>
                <h2 className="font-heading text-2xl font-semibold leading-tight text-white sm:text-3xl">
                  Meet Siddhartha Sir in Person for{" "}
                  <span className="italic text-gold">
                    2027–28 Batch Counseling
                  </span>
                </h2>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-white/85 sm:text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>{INSTITUTE.contact.shortAddress}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar
                      className="h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>Mon – Sat · 7:00 AM – 8:00 PM</span>
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-stretch gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
                <Link
                  href="/#admissions"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gold px-5 text-sm font-bold text-slate-950 transition-colors hover:bg-gold/90"
                >
                  <span>Reserve Your Seat</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/#courses"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <span>Explore Batches</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATE INSPECTOR MODAL */}
      <Dialog
        open={activeCert !== null}
        onOpenChange={(open) => {
          if (!open) setActiveCertIndex(null);
        }}
      >
        <DialogContent className="flex max-h-[90dvh] flex-col gap-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-0 sm:max-w-2xl">
          {activeCert && (
            <>
              <DialogHeader className="shrink-0 border-b border-slate-200 bg-surface-subtle px-5 py-4 pr-12 text-left">
                <DialogTitle className="font-heading text-lg font-semibold normal-case tracking-normal text-slate-950">
                  {activeCert.title}
                </DialogTitle>
                <DialogDescription className="mt-0.5 text-xs text-slate-600">
                  {activeCert.issuer} · {activeCert.date}
                </DialogDescription>
              </DialogHeader>

              <div className="flex min-h-0 flex-1 justify-center overflow-y-auto bg-slate-100 p-4 sm:p-5">
                <img
                  src={activeCert.previewImageUrl}
                  alt={activeCert.title}
                  referrerPolicy="no-referrer"
                  className={cn(
                    "h-auto rounded-lg border border-slate-200 bg-white object-contain shadow-sm",
                    activeCert.orientation === "portrait"
                      ? "w-full max-w-md"
                      : "w-full max-w-2xl",
                  )}
                />
              </div>

              <div className="flex shrink-0 flex-wrap items-center justify-between gap-2.5 border-t border-slate-200 bg-white px-5 py-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepCert(-1)}
                    className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => stepCert(1)}
                    className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="ml-1 font-mono text-xs text-slate-500">
                    {(activeCertIndex ?? 0) + 1} / {filteredCertificates.length}
                  </span>
                </div>

                <a
                  href={activeCert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-semibold text-white transition-colors hover:bg-navy-deep"
                >
                  <ExternalLink
                    className="h-3.5 w-3.5 text-gold"
                    aria-hidden="true"
                  />
                  <span>Open Official PDF</span>
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
