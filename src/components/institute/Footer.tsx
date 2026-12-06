"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { INSTITUTE } from "@/data/institute";
import type { PortalRole } from "./LoginModal";

interface FooterProps {
  onOpenLogin: (role: PortalRole) => void;
}

export function Footer({ onOpenLogin }: FooterProps) {
  const currentYear = 2026;

  return (
    <footer className="mt-auto border-t border-slate-200 bg-surface-subtle text-slate-900">
      {/* Subtle Regal Top Accent Line */}
      <div className="h-1 w-full bg-gradient-to-r from-primary via-cobalt to-gold" />

      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 section-padding-compact">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand Identity & Institutional Trust */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src={INSTITUTE.logoPath}
                alt="Siddhartha Institute for English official crest"
                referrerPolicy="no-referrer"
                className="h-12 w-12 shrink-0 object-contain"
              />
              <span className="flex flex-col leading-tight">
                <span className="font-heading text-lg font-bold text-slate-900">
                  {INSTITUTE.brandTitle}
                </span>
                <span className="text-xs font-semibold text-gold-deep">
                  {INSTITUTE.brandSubtitle} · {INSTITUTE.tagline}
                </span>
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              In-person English coaching in Falakata for school success,
              stronger communication, and confident spoken fluency.
            </p>

            <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 inline-flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-gold-deep shrink-0" />
              <div className="text-xs leading-snug">
                <p className="font-semibold text-slate-900">
                  Govt. of India MSME Udyam Registered
                </p>
                <p className="font-mono tabular-nums text-slate-600">
                  {INSTITUTE.udyamNumber}
                </p>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="font-heading text-base font-semibold text-slate-900">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/#courses" className="rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                  Courses &amp; Batches
                </Link>
              </li>
              <li>
                <Link href="/#admissions" className="rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                  Offline Admissions
                </Link>
              </li>
              <li>
                <Link href="/about" className="rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                  About &amp; Faculty
                </Link>
              </li>
              <li>
                <Link href="/results" className="rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                  Results &amp; Certificates
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                  Campus Gallery
                </Link>
              </li>
              <li>
                <Link href="/study-corner" className="rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                  Study Corner
                </Link>
              </li>
              <li>
                <Link href="/contact" className="rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                  Contact Campus
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Programmes & Portal Shortcuts */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-3.5">
              <h3 className="font-heading text-base font-semibold text-slate-900">
                Dedicated Tracks
              </h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>Primary Wing (Classes 1–5 · Class 5 Medium Split)</li>
                <li>Secondary Wing (Classes 6–10 · Board Focus)</li>
                <li>Higher Secondary (Class 11 Sem 1–4 &amp; Class 12)</li>
                <li>Spoken English (5-Level Fluency Ladder)</li>
                <li>Special Mathematics &amp; Special Science</li>
              </ul>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-slate-200">
              <p className="text-xs font-semibold text-slate-900">
                Institute Portal Login
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                <button
                  type="button"
                  onClick={() => onOpenLogin("student")}
                  className="font-semibold text-primary hover:underline cursor-pointer"
                >
                  Student
                </button>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => onOpenLogin("teacher")}
                  className="font-semibold text-primary hover:underline cursor-pointer"
                >
                  Teacher
                </button>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => onOpenLogin("admin")}
                  className="font-semibold text-primary hover:underline cursor-pointer"
                >
                  Admin
                </button>
              </div>
            </div>
          </div>

          {/* Column 4: Falakata Campus Contact */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-heading text-base font-semibold text-slate-900">
              Falakata Campus
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>{INSTITUTE.contact.fullAddress}</span>
              </li>
              <li>
                <a
                  href={`tel:${INSTITUTE.contact.phoneRaw}`}
                  className="inline-flex items-center gap-2.5 font-semibold text-slate-900 hover:text-primary transition-colors"
                >
                  <Phone className="h-4 w-4 text-primary shrink-0" />
                  <span className="tabular-nums">{INSTITUTE.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${INSTITUTE.contact.email}`}
                  className="inline-flex items-center gap-2.5 break-all hover:text-primary transition-colors"
                >
                  <Mail className="h-4 w-4 text-primary shrink-0" />
                  <span>{INSTITUTE.contact.email}</span>
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <a
                href={INSTITUTE.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-900 hover:border-primary/40 hover:text-primary transition-colors shadow-xs"
              >
                <span>Official Facebook Page</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col gap-2.5 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {INSTITUTE.fullName}. All rights reserved.
          </p>
          <p>
            Centre Head: Siddhartha Bhuimali · Subhash Pally, Falakata, Alipurduar (735211)
          </p>
        </div>
      </div>
    </footer>
  );
}
