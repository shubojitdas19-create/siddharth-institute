"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Globe,
  GraduationCap,
  MapPin,
  Phone,
  Quote,
  Sparkles,
  Users,
} from "lucide-react";
import { DIRECTOR_PROFILE, INSTITUTE } from "@/data/institute";

const EXTRACTED_CREDENTIALS = [
  {
    title: "B.A. English (Hons)",
    detail: "NBU & IGNOU · 2013 & 2016",
    icon: GraduationCap,
  },
  {
    title: "D.El.Ed. Qualified",
    detail: "Structured Child Pedagogy",
    icon: BookOpen,
  },
  {
    title: "CIET-NCERT & Google",
    detail: "8 National Educator Certs",
    icon: Award,
  },
];

const EXTRACTED_EXPERTISE = [
  {
    title: "Fluency & Comprehension",
    detail: "Creative, medium-aware classroom lessons",
    icon: Sparkles,
  },
  {
    title: "Complete LSRW Drills",
    detail: "Reading, Writing, Speaking & Listening",
    icon: BookOpen,
  },
  {
    title: "Boards & IELTS / TOEFL",
    detail: "School exams to international readiness",
    icon: Award,
  },
  {
    title: "Parent-Teacher Connects",
    detail: "Regular progress reports & reviews",
    icon: Users,
  },
];

export function DirectorSpotlight() {
  return (
    <section
      id="director"
      className="bg-surface-subtle py-14 sm:py-18 lg:py-22 border-b border-slate-200 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-11 items-center">
          {/* LEFT COLUMN (5 cols): Real DSLR Stage Portrait — NO raw resume image */}
          <div className="lg:col-span-5 space-y-3.5">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-editorial aspect-[4/3.6] sm:aspect-[4/3.8] group">
              <img
                src={DIRECTOR_PROFILE.photoStageAction}
                alt="Centre Head Siddhartha Bhuimali addressing students and parents on stage in Falakata"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-[50%_18%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/25 to-transparent" />

              {/* Top Experience Badge */}
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                <span className="rounded-md bg-primary/95 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-gold border border-white/15">
                  14+ YEARS EXPERIENCE
                </span>
                <span className="rounded-md bg-slate-950/60 backdrop-blur-md px-2.5 py-1 text-[11px] font-medium text-white/95 border border-white/15">
                  Est. 2015
                </span>
              </div>

              {/* Bottom Identity Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                  {DIRECTOR_PROFILE.role}
                </p>
                <h3 className="mt-0.5 font-editorial text-2xl sm:text-[1.75rem] font-semibold text-white leading-tight">
                  {DIRECTOR_PROFILE.name}
                </h3>
                <p className="mt-1 text-xs text-white/80">
                  Your Total English Solution · Subhash Pally, Falakata
                </p>
              </div>
            </div>

            {/* Extracted Languages & Campus Bar (Directly from Teacher Profile) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-mist text-primary mt-0.5">
                  <Globe className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Languages
                  </p>
                  <p className="mt-0.5 text-xs font-bold text-slate-900 leading-snug">
                    English (Fluent), Bengali, Hindi &amp; Nepali
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold-soft text-gold-deep mt-0.5">
                  <MapPin className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Campus Mentor
                  </p>
                  <p className="mt-0.5 text-xs font-bold text-slate-900 leading-snug">
                    Subhash Pally, Falakata
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (7 cols): Extracted Bio, Degrees, Core Focus & Quote */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
                <span className="h-[2px] w-5 rounded-full bg-gold" />
                <span>From the Centre Head&apos;s Desk</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[2.45rem] font-semibold leading-[1.12] text-slate-950">
                Dedicated English Mentorship Led by{" "}
                <span className="italic text-primary">Siddhartha Bhuimali</span>
              </h2>
              <p className="text-sm sm:text-[15.5px] leading-relaxed text-slate-600">
                With <strong className="text-slate-900">14 years of dedicated teaching</strong>{" "}
                across age groups and school mediums, Siddhartha Sir combines
                structured English Honours rigour with modern CIET-NCERT &amp;
                Google for Education methodologies in a warm, inclusive offline
                classroom.
              </p>
            </div>

            {/* Extracted Qualifications Row (3 Crisp Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
              {EXTRACTED_CREDENTIALS.map((cred) => {
                const Icon = cred.icon;
                return (
                  <div
                    key={cred.title}
                    className="card-scholarly rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-mist text-primary">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-sans text-sm font-bold text-slate-950 leading-tight">
                        {cred.title}
                      </p>
                      <p className="mt-0.5 text-[11.5px] text-slate-500 leading-snug">
                        {cred.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Extracted Classroom Expertise (2x2 Scannable Visual Grid) */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-3">
                Core Teaching &amp; Mentoring Focus
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {EXTRACTED_EXPERTISE.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-2.5 rounded-lg bg-surface-subtle/80 p-3"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary mt-0.5">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-[13px] font-bold text-slate-900 leading-snug">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[11.5px] text-slate-600 leading-snug">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Editorial Pull Quote */}
            <blockquote className="rounded-xl border border-primary/15 bg-white px-4 sm:px-5 py-4 flex items-start gap-3">
              <Quote className="h-5 w-5 text-gold shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm italic leading-relaxed text-slate-700">
                &ldquo;{DIRECTOR_PROFILE.quote}&rdquo;
              </p>
            </blockquote>

            {/* Clean Dual CTA Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Link
                href="/about"
                className="inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(15,43,91,0.5)] hover:bg-navy-deep transition-all"
              >
                <span>Full Faculty &amp; Story</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${INSTITUTE.contact.phoneRaw}`}
                className="inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-primary hover:border-primary hover:bg-surface-mist/40 transition-colors"
              >
                <Phone className="h-4 w-4 text-gold-deep" />
                <span>Call {INSTITUTE.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
