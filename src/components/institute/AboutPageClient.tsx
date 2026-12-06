"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Mic,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
  ZoomIn,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { assetUrl, DIRECTOR_PROFILE, INSTITUTE } from "@/data/institute";
import { CERTIFICATES } from "@/data/achievements";

const JOURNEY_MILESTONES = [
  {
    year: "2015",
    label: "15 August 2015",
    title: "Founded in Subhash Pally, Falakata",
    description:
      "Started with a clear mission: bring structured English Honours rigour, clear grammar logic, and fearless spoken fluency to students of Falakata and Alipurduar.",
    image: assetUrl("/illustrations/pillar-lsrw.jpg"),
    tag: "The Foundation",
  },
  {
    year: "Medium",
    label: "Tailored Architecture",
    title: "Separate Medium & Semester Batches",
    description:
      "Introduced strictly separate Class 5 English Medium and Bengali Medium batches, alongside semester-wise Class 11 (Semesters 1–4) and board-aligned Class 10 & 12 mentorship.",
    image: assetUrl("/illustrations/pillar-copy.jpg"),
    tag: "Structured Batches",
  },
  {
    year: "5 Levels",
    label: "Spoken Fluency Ladder",
    title: "Stage Confidence & Annual Awards",
    description:
      "Built the 5-Level Spoken English programme from Phonic Fun Family to Advanced Spoken—reinforced through role-play, storytelling, stage speech, and Annual Achievement Awards.",
    image: assetUrl("/illustrations/pillar-stage.jpg"),
    tag: "Spoken Mastery",
  },
  {
    year: "2026",
    label: "National Recognition",
    title: "Govt. Udyam MSME & CIET-NCERT Aligned",
    description:
      "Officially registered under Govt. of India MSME Udyam (UDYAM-WB-01-0039403) and enriched by 8 CIET-NCERT & Google for Education national educator certifications.",
    image: assetUrl("/illustrations/pillar-progress.jpg"),
    tag: "Verified Excellence",
  },
];

const OFFLINE_PILLARS = [
  {
    icon: BookOpen,
    title: "Line-by-Line Notebook Review",
    description:
      "Every student's classwork and composition notebook is checked personally in class so grammar errors are corrected on the spot—never left unnoticed.",
  },
  {
    icon: Mic,
    title: "Live Peer Speaking Floor",
    description:
      "Hesitation disappears in a real room. Students practise pronunciation, role-play, storytelling, and speech delivery face-to-face with peers.",
  },
  {
    icon: Users,
    title: "Transparent Parent Sync",
    description:
      "Scheduled unit evaluations, progress reports, and direct offline parent-teacher meetings keep families clearly informed at every step.",
  },
];

const UDYAM_CERT = CERTIFICATES[0];

const UDYAM_DETAILS = [
  { label: "Udyam Registration No.", value: INSTITUTE.udyamNumber, mono: true },
  { label: "Registered Enterprise", value: "Siddhartha Institute for English (Advance English)" },
  { label: "Date of Establishment", value: INSTITUTE.establishedDate },
  { label: "Udyam Registration Date", value: "06 November 2026" },
  { label: "NIC Activity Code", value: INSTITUTE.nicClassification },
  { label: "Verified Campus Address", value: INSTITUTE.contact.fullAddress },
];

export function AboutPageClient() {
  const [activeMilestone, setActiveMilestone] = useState(0);
  const [udyamZoomOpen, setUdyamZoomOpen] = useState(false);

  const currentMilestone = JOURNEY_MILESTONES[activeMilestone];

  return (
    <div className="bg-white">
      {/* 1. EDITORIAL PAGE HERO */}
      <section className="bg-white border-b border-slate-200 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-18 overflow-x-clip">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-6"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-primary font-semibold">About &amp; Faculty</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-deep">
                <span className="h-[2px] w-5 rounded-full bg-gold" />
                <span>Est. 15 August 2015 · Subhash Pally, Falakata</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-[3.1rem] font-semibold leading-[1.09] text-slate-950">
                A Decade of Disciplined Offline{" "}
                <span className="italic text-primary">English Mentorship</span>
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600 max-w-2xl">
                Founded by senior educator{" "}
                <strong className="text-slate-900">Siddhartha Bhuimali</strong>,
                Siddhartha Institute for English (Advance English) is a
                Government MSME / Udyam registered coaching institution dedicated
                to building deep grammar clarity, board excellence, and fearless
                spoken fluency in Falakata, Alipurduar.
              </p>

              {/* 4 Crisp Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-1">
                {INSTITUTE.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-slate-200 bg-surface-subtle/75 px-3.5 py-3"
                  >
                    <p className="font-heading text-xl sm:text-2xl font-semibold text-primary leading-none">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-[11px] font-semibold text-slate-700 leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual Collage (DSLR watermark-free photos) */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-12 gap-3">
                <div className="col-span-12 relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 aspect-[16/10] shadow-editorial group">
                  <img
                    src={assetUrl(
                      "/photos/WhatsApp Image 2026-12-06 at 07.43.18 (2).jpeg",
                    )}
                    alt="Siddhartha Institute for English students and faculty on stage during Annual Award Ceremony"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                    <div>
                      <p className="text-[10.5px] font-semibold uppercase tracking-wider text-gold">
                        Annual Honour Roll · Falakata
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-white">
                        Celebrating Consistent Academic &amp; Spoken Growth
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-span-7 relative overflow-hidden rounded-xl border border-slate-200 bg-slate-900 aspect-[16/10]">
                  <img
                    src={assetUrl(
                      "/photos/WhatsApp Image 2026-12-06 at 07.43.10.jpeg",
                    )}
                    alt="Offline classroom reading session in institute uniforms"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <div className="col-span-5 rounded-xl border border-primary/15 bg-primary p-3.5 sm:p-4 text-white flex flex-col justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-gold">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <div className="mt-2">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-gold">
                      100% Offline
                    </p>
                    <p className="mt-0.5 text-xs font-semibold leading-snug text-white">
                      Personal Face-to-Face Coaching Only
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FOUNDER & CENTRE HEAD FULL PROFILE */}
      <section
        id="faculty"
        className="bg-surface-subtle border-b border-slate-200 py-14 sm:py-18 lg:py-22 overflow-x-clip"
      >
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-11 items-start">
            {/* Left Portrait & Contact Rail */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-editorial aspect-[4/3.8] group">
                <img
                  src={DIRECTOR_PROFILE.photoStageAction}
                  alt="Siddhartha Bhuimali, Founder and Centre Head of Siddhartha Institute for English"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_18%] transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/25 to-transparent" />
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span className="rounded-md bg-primary/95 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-gold border border-white/15">
                    14+ YEARS TEACHING
                  </span>
                  <span className="rounded-md bg-slate-950/60 backdrop-blur-md px-2.5 py-1 text-[11px] font-medium text-white border border-white/15">
                    Founder &amp; Head
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                    {DIRECTOR_PROFILE.role}
                  </p>
                  <h2 className="mt-0.5 font-heading text-2xl sm:text-[1.85rem] font-semibold text-white leading-tight">
                    {DIRECTOR_PROFILE.name}
                  </h2>
                  <p className="mt-1 text-xs text-white/80">
                    B.A. English (Hons) · D.El.Ed. · CIET-NCERT &amp; Google for Education Certified
                  </p>
                </div>
              </div>

              {/* Languages Spoken */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                  <Globe className="h-3.5 w-3.5 text-primary" />
                  <span>Multilingual Classroom Connect</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {DIRECTOR_PROFILE.languages.map((lang) => (
                    <div
                      key={lang}
                      className="rounded-lg border border-slate-200 bg-surface-subtle/70 px-3 py-2 text-xs font-semibold text-slate-800 flex items-center gap-2"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                      <span>{lang}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-2.5 text-[11.5px] text-slate-500 leading-relaxed">
                  Bridges concepts naturally for both English Medium and Bengali
                  Medium learners across North Bengal.
                </p>
              </div>

              {/* Direct Faculty Contact */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Direct Counseling Contact
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <a
                    href={`tel:${INSTITUTE.contact.phoneRaw}`}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-3.5 text-xs font-semibold text-white hover:bg-navy-deep transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-gold" />
                    <span>{INSTITUTE.contact.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${INSTITUTE.contact.email}`}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-primary hover:border-primary hover:bg-surface-mist/40 transition-colors truncate"
                  >
                    <Mail className="h-3.5 w-3.5 text-gold-deep shrink-0" />
                    <span className="truncate">Email Faculty</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Structured Faculty Dossier */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
                  <span className="h-[2px] w-5 rounded-full bg-gold" />
                  <span>Faculty Profile &amp; Academic Pedigree</span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-[2.45rem] font-semibold leading-[1.12] text-slate-950">
                  Meet Our Founder &amp;{" "}
                  <span className="italic text-primary">Principal Educator</span>
                </h2>
                <p className="text-sm sm:text-[15.5px] leading-relaxed text-slate-600">
                  {DIRECTOR_PROFILE.bioSummary}
                </p>
              </div>

              {/* Quote */}
              <blockquote className="rounded-xl border border-primary/15 bg-white px-5 py-4 flex items-start gap-3">
                <Quote className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm italic leading-relaxed text-slate-700">
                  &ldquo;{DIRECTOR_PROFILE.quote}&rdquo;
                </p>
              </blockquote>

              {/* Academic Qualifications */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-lg sm:text-xl font-semibold text-slate-950">
                    Education &amp; National Certifications
                  </h3>
                  <Link
                    href="/results"
                    className="text-xs font-semibold text-primary hover:text-gold-deep transition-colors inline-flex items-center gap-1"
                  >
                    <span>View All 9 Certificates</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="space-y-2.5">
                  {DIRECTOR_PROFILE.education.map((edu, idx) => (
                    <div
                      key={edu.degree}
                      className="rounded-xl border border-slate-200 bg-white p-4 flex items-start gap-3.5"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-mist text-primary mt-0.5">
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
                          <span className="font-mono text-[11px] font-semibold text-gold-deep bg-gold-soft px-2 py-0.5 rounded-md">
                            {edu.years}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          {edu.institutions}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Classroom Mentoring & Responsibilities */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3.5">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-gold-deep" />
                  <h3 className="text-sm font-bold text-slate-950">
                    Core Classroom Responsibilities &amp; Exam Mentoring
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {DIRECTOR_PROFILE.teachingResponsibilities.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 rounded-lg bg-surface-subtle/80 p-3"
                    >
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <p className="text-xs leading-relaxed text-slate-700">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE INSTITUTE STORY & OFFLINE PHILOSOPHY */}
      <section className="bg-white border-b border-slate-200 py-14 sm:py-18 lg:py-22 overflow-x-clip">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
              <span className="h-[2px] w-5 rounded-full bg-gold" />
              <span>Our Story &amp; Classroom Philosophy</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[2.45rem] font-semibold leading-[1.12] text-slate-950">
              How We Built Falakata&apos;s{" "}
              <span className="italic text-primary">Total English Solution</span>
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              Explore the four defining milestones behind our offline classroom
              culture—from our 2015 founding to today&apos;s structured academic
              and spoken fluency system.
            </p>
          </div>

          {/* Interactive 4-Step Visual Milestone Explorer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Milestone Selector Grid (zero clip on mobile) */}
            <div className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-2.5">
              {JOURNEY_MILESTONES.map((item, idx) => {
                const isActive = idx === activeMilestone;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActiveMilestone(idx)}
                    className={`text-left rounded-xl border p-3.5 sm:p-4 transition-all ${
                      isActive
                        ? "border-primary bg-primary text-white shadow-editorial"
                        : "border-slate-200 bg-surface-subtle/60 text-slate-800 hover:border-primary/40 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] font-semibold ${
                          isActive ? "text-gold" : "text-gold-deep"
                        }`}
                      >
                        0{idx + 1} · {item.year}
                      </span>
                      <span
                        className={`hidden sm:inline text-[10.5px] font-medium ${
                          isActive ? "text-white/75" : "text-slate-500"
                        }`}
                      >
                        {item.tag}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-xs sm:text-sm font-bold leading-snug ${
                        isActive ? "text-white" : "text-slate-950"
                      }`}
                    >
                      {item.title}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Visual Storyboard Card */}
            <div className="lg:col-span-7">
              <div
                key={currentMilestone.title}
                className="animate-gentle-rise overflow-hidden rounded-2xl border border-slate-200 bg-surface-subtle/50 shadow-editorial"
              >
                <div className="relative aspect-[16/9] bg-slate-900 overflow-hidden">
                  <img
                    src={currentMilestone.image}
                    alt={currentMilestone.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="rounded-md bg-primary/95 px-2.5 py-1 text-[11px] font-semibold text-gold border border-white/15">
                      {currentMilestone.label}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-white/90 bg-slate-950/55 px-2.5 py-1 rounded-md border border-white/15">
                      0{activeMilestone + 1} / 04
                    </span>
                  </div>
                </div>
                <div className="p-5 sm:p-6 bg-white space-y-2.5">
                  <h3 className="font-heading text-xl sm:text-2xl font-semibold text-slate-950">
                    {currentMilestone.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {currentMilestone.description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Why Strictly Offline? 3 Visual Pillars + Spoken Activities Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {OFFLINE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="card-scholarly rounded-xl border border-slate-200 bg-surface-subtle/55 p-5 space-y-3"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-gold">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-slate-950">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-[13.5px] leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Signature Spoken Classroom Activities Strip */}
          <div className="rounded-xl border border-slate-200 bg-surface-subtle/60 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-deep">
                Weekly Spoken English Lab Activities
              </p>
              <p className="mt-0.5 text-sm font-bold text-slate-950">
                Confidence built through active classroom participation
              </p>
            </div>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
              {DIRECTOR_PROFILE.spokenActivities.map((activity) => (
                <span
                  key={activity}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-primary text-center"
                >
                  {activity}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. GOVERNMENT MSME / UDYAM REGISTRATION VERIFICATION */}
      <section className="bg-surface-subtle border-b border-slate-200 py-14 sm:py-18 lg:py-22 overflow-x-clip">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-11 items-center">
            {/* Left Real Extracted Udyam Certificate PNG Preview */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-editorial space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-primary">
                    <FileCheck2 className="h-4 w-4 text-gold-deep" />
                    <span>Official Govt. Document</span>
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-slate-500">
                    Page 1 Preview
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setUdyamZoomOpen(true)}
                  className="group relative block w-full overflow-hidden rounded-xl border border-slate-200 bg-surface-subtle aspect-[3/3.6] focus:outline-none focus:ring-2 focus:ring-primary"
                  aria-label="Inspect Government of India Udyam MSME Registration Certificate"
                >
                  <img
                    src={UDYAM_CERT.previewImageUrl}
                    alt="Government of India MSME Udyam Registration Certificate for Siddhartha Institute for English"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain bg-white p-2 transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-3.5 flex items-center justify-between">
                    <span className="text-xs font-semibold text-white">
                      Click to Zoom &amp; Verify
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-primary">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </div>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setUdyamZoomOpen(true)}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-semibold text-white hover:bg-navy-deep transition-colors"
                  >
                    <ZoomIn className="h-3.5 w-3.5 text-gold" />
                    <span>Inspect Preview</span>
                  </button>
                  <a
                    href={UDYAM_CERT.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-primary hover:border-primary hover:bg-surface-mist/40 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open PDF</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Structured Institutional Registry Ledger */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
                  <span className="h-[2px] w-5 rounded-full bg-gold" />
                  <span>Institutional Recognition &amp; Trust</span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-[2.35rem] font-semibold leading-[1.12] text-slate-950">
                  Government of India{" "}
                  <span className="italic text-primary">
                    MSME / Udyam Registered
                  </span>
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">
                  Parents can verify our institutional authenticity with complete
                  peace of mind. Siddhartha Institute for English (Advance
                  English) is officially registered under the Ministry of Micro,
                  Small &amp; Medium Enterprises, Government of India.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100 overflow-hidden">
                {UDYAM_DETAILS.map((row) => (
                  <div
                    key={row.label}
                    className="px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                  >
                    <span className="text-xs font-semibold text-slate-500">
                      {row.label}
                    </span>
                    <span
                      className={`text-xs sm:text-[13.5px] font-bold text-slate-950 sm:text-right ${
                        row.mono ? "font-mono text-primary" : ""
                      }`}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Link
                  href="/results"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white hover:bg-navy-deep transition-colors"
                >
                  <Award className="h-4 w-4 text-gold" />
                  <span>Explore All 9 Official Certificates</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/gallery"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-primary hover:border-primary hover:bg-surface-mist/40 transition-colors"
                >
                  <span>Tour Classroom Gallery</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ARCHITECTURAL CAMPUS VISIT & ADMISSIONS CTA */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-primary text-white p-6 sm:p-10 lg:p-12 shadow-editorial relative overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                  <Building2 className="h-4 w-4" />
                  <span>Visit Our Falakata Campus</span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-[2.2rem] font-semibold leading-tight text-white">
                  Meet Siddhartha Sir in Person for{" "}
                  <span className="italic text-gold">
                    2026–27 Batch Counseling
                  </span>
                </h2>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-white/85 pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-gold shrink-0" />
                    <span>{INSTITUTE.contact.shortAddress}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-gold shrink-0" />
                    <span>Mon – Sat · 7:00 AM – 8:00 PM</span>
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch gap-3 lg:justify-end">
                <Link
                  href="/#admissions"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gold px-6 text-sm font-bold text-slate-950 hover:bg-gold/90 transition-colors"
                >
                  <span>Reserve Your Seat</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/#courses"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                >
                  <span>Explore All Batches</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UDYAM CERTIFICATE ZOOM MODAL */}
      <Dialog open={udyamZoomOpen} onOpenChange={setUdyamZoomOpen}>
        <DialogContent className="sm:max-w-2xl rounded-xl p-0 overflow-hidden border border-slate-200 bg-white">
          <DialogHeader className="px-5 py-4 border-b border-slate-200 bg-surface-subtle text-left">
            <DialogTitle className="font-heading text-lg font-semibold text-slate-950 normal-case tracking-normal">
              {UDYAM_CERT.title}
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-600 mt-0.5">
              {UDYAM_CERT.issuer} · {UDYAM_CERT.credentialCode}
            </DialogDescription>
          </DialogHeader>
          <div className="p-4 sm:p-5 bg-slate-100 max-h-[70vh] overflow-y-auto flex justify-center">
            <img
              src={UDYAM_CERT.previewImageUrl}
              alt={UDYAM_CERT.title}
              referrerPolicy="no-referrer"
              className="w-full max-w-lg rounded-lg border border-slate-200 bg-white shadow-sm"
            />
          </div>
          <div className="px-5 py-3.5 border-t border-slate-200 bg-white flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
            <p className="text-xs text-slate-600">
              Verified Registration:{" "}
              <strong className="font-mono text-primary">
                {INSTITUTE.udyamNumber}
              </strong>
            </p>
            <a
              href={UDYAM_CERT.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-semibold text-white hover:bg-navy-deep transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5 text-gold" />
              <span>Open Official PDF</span>
            </a>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
