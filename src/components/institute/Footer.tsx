"use client";

import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { INSTITUTE } from "@/data/institute";
import { LEGAL_DOCUMENTS } from "@/data/legal";
import type { PortalRole } from "./LoginModal";

interface FooterProps {
  onOpenLogin: (role: PortalRole) => void;
}

const EXPLORE_LINKS = [
  { label: "Courses", href: "/#courses" },
  { label: "Admissions", href: "/#admissions" },
  { label: "About", href: "/about" },
  { label: "Results", href: "/results" },
  { label: "Gallery", href: "/gallery" },
  { label: "Study Corner", href: "/study-corner" },
  { label: "Contact", href: "/contact" },
];

const PROGRAMME_LINKS = [
  { label: "Classes 1–5", href: "/#courses" },
  { label: "Classes 6–10", href: "/#courses" },
  { label: "Classes 11–12", href: "/#courses" },
  { label: "Spoken English", href: "/#courses" },
  { label: "Maths & Science", href: "/#courses" },
];

const PORTAL_ROLES: { role: PortalRole; label: string }[] = [
  { role: "student", label: "Student" },
  { role: "teacher", label: "Teacher" },
  { role: "admin", label: "Admin" },
];

const focusRing =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-primary";

const linkClass = `text-primary-foreground/75 transition-colors hover:text-primary-foreground ${focusRing}`;

function ColumnHeading({ children }: { children: string }) {
  return (
    <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
      {children}
    </h3>
  );
}

export function Footer({ onOpenLogin }: FooterProps) {
  const currentYear = 2026;
  const { contact } = INSTITUTE;

  return (
    <footer className="mt-auto bg-primary text-primary-foreground">
      <div aria-hidden="true" className="h-1 w-full bg-gradient-to-r from-gold-deep via-gold to-gold-deep" />

      <div className="site-container pt-10 pb-6 sm:pt-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-12 lg:gap-x-10">
          <div className="col-span-2 space-y-5 lg:col-span-4">
            <Link href="/" className={`inline-flex items-center gap-3 ${focusRing}`}>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-background p-1.5">
                <img
                  src={INSTITUTE.logoPath}
                  alt=""
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-heading text-lg font-bold">{INSTITUTE.brandTitle}</span>
                <span className="text-xs font-medium text-gold">
                  {INSTITUTE.brandSubtitle} · {INSTITUTE.tagline}
                </span>
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-primary-foreground/75">
              In-person English coaching in Falakata for school success, stronger
              communication and confident spoken fluency since {INSTITUTE.establishedYear}.
            </p>

            <div className="inline-flex items-center gap-3 rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 px-3.5 py-2.5">
              <ShieldCheck className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              <p className="text-xs leading-snug">
                <span className="block font-semibold">Udyam Registered (MSME, Govt. of India)</span>
                <span className="font-mono tabular-nums text-primary-foreground/70">
                  {INSTITUTE.udyamNumber}
                </span>
              </p>
            </div>
          </div>

          <nav aria-label="Explore" className="lg:col-span-2">
            <ColumnHeading>Explore</ColumnHeading>
            <ul className="space-y-2.5 text-sm">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Programmes" className="lg:col-span-2">
            <ColumnHeading>Programmes</ColumnHeading>
            <ul className="space-y-2.5 text-sm">
              {PROGRAMME_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-4">
            <ColumnHeading>Visit &amp; Contact</ColumnHeading>
            <ul className="space-y-3.5 text-sm text-primary-foreground/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <address className="not-italic">{contact.fullAddress}</address>
              </li>
              <li>
                <a
                  href={`tel:${contact.phoneRaw}`}
                  className={`inline-flex items-center gap-3 font-semibold text-primary-foreground ${focusRing} hover:text-gold`}
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span className="tabular-nums">{contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className={`inline-flex items-center gap-3 break-all ${linkClass}`}
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  Mon – Sat · 7:00 AM – 12:30 PM &amp; 3:00 PM – 8:00 PM
                </span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-semibold text-primary-foreground/60">
                Portal login
              </span>
              {PORTAL_ROLES.map(({ role, label }) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => onOpenLogin(role)}
                  className={`cursor-pointer rounded-full border border-primary-foreground/25 px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-colors hover:border-gold hover:text-gold ${focusRing}`}
                >
                  {label}
                </button>
              ))}
              <a
                href={contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`ml-auto inline-flex items-center gap-1 text-xs font-semibold text-primary-foreground/75 hover:text-primary-foreground ${focusRing}`}
              >
                Facebook
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-primary-foreground/15 pt-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <nav aria-label="Legal">
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold">
                {LEGAL_DOCUMENTS.map((doc) => (
                  <li key={doc.slug}>
                    <Link href={doc.href} className={linkClass}>
                      {doc.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <p className="text-xs text-primary-foreground/65">
              © {currentYear} {INSTITUTE.brandTitle} ({INSTITUTE.brandSubtitle}). All rights reserved.
            </p>
          </div>
          <p className="mt-3 max-w-3xl text-[11px] leading-relaxed text-primary-foreground/55">
            A private coaching institute. Not a school or examination board; board and
            university names are used only to describe the syllabus supported.
          </p>
        </div>
      </div>
    </footer>
  );
}
