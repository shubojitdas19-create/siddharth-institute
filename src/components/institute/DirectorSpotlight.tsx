import Link from "next/link";
import { ArrowRight, Award, Calendar, GraduationCap, Phone, Quote } from "lucide-react";
import { DIRECTOR_PROFILE, INSTITUTE } from "@/data/institute";

const KEY_FACTS = [
  {
    title: "14+ years teaching",
    detail: "Classes 1–12, all mediums",
    icon: Calendar,
  },
  {
    title: "B.A. English (Hons)",
    detail: "NBU & IGNOU",
    icon: GraduationCap,
  },
  {
    title: "CIET-NCERT certified",
    detail: "Also Google for Education",
    icon: Award,
  },
];

export function DirectorSpotlight() {
  return (
    <section
      id="director"
      className="overflow-x-clip border-b border-slate-200 bg-surface-subtle py-8 sm:py-10 lg:py-12"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          <figure className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-5">
            <div className="aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[440px]">
              <img
                src={DIRECTOR_PROFILE.photoStageAction}
                alt="Centre Head Siddhartha Bhuimali addressing students and parents on stage in Falakata"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[50%_18%]"
              />
            </div>
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-primary shadow-sm">
              Teaching in Falakata since 2015
            </figcaption>
          </figure>

          <div className="flex min-w-0 flex-col gap-5 lg:col-span-7 lg:justify-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
                <span className="h-[2px] w-5 shrink-0 rounded-full bg-gold" />
                <span>From the Centre Head</span>
              </div>
              <h2 className="mt-2 font-heading text-[1.5rem] font-semibold leading-[1.15] text-balance text-slate-950 sm:text-3xl lg:text-[2.25rem]">
                Learn English with{" "}
                <span className="italic text-primary">{DIRECTOR_PROFILE.name}</span>
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-gold-deep">
                {DIRECTOR_PROFILE.role}
              </p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:mt-3 sm:text-[15px]">
                From first words to board exams and IELTS/TOEFL, in Bengali and English
                medium.
              </p>
            </div>

            <ul className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white sm:grid sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {KEY_FACTS.map((fact) => {
                const Icon = fact.icon;
                return (
                  <li key={fact.title} className="flex items-center gap-3 p-3.5 sm:p-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-mist text-primary">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold leading-tight text-slate-950">
                        {fact.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-slate-500">
                        {fact.detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <blockquote className="relative rounded-xl bg-white p-3.5 pl-10 shadow-sm ring-1 ring-slate-200 sm:p-5 sm:pl-14">
              <Quote
                className="absolute left-3.5 top-3.5 h-4 w-4 text-gold sm:left-5 sm:top-5 sm:h-5 sm:w-5"
                aria-hidden="true"
              />
              <p className="font-heading text-[15px] italic leading-relaxed text-slate-800 sm:text-lg">
                {DIRECTOR_PROFILE.quote}
              </p>
              <footer className="mt-2 text-xs font-semibold text-slate-500">
                {DIRECTOR_PROFILE.name}
              </footer>
            </blockquote>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <Link
                href="/about"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
              >
                <span>Read full profile</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={`tel:${INSTITUTE.contact.phoneRaw}`}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-primary transition-colors hover:border-primary"
              >
                <Phone className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                <span>Call {INSTITUTE.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
