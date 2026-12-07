"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { INSTITUTE } from "@/data/institute";
import { LEGAL_DOCUMENTS } from "@/data/legal";
import { usePortalLinks } from "@/lib/portal-links";
import { WhatsAppIcon } from "./WhatsAppIcon";

const EXPLORE_LINKS = [
  { label: "Courses", href: "/#courses" },
  { label: "Admissions", href: "/#admissions" },
  { label: "About & Principal", href: "/about" },
  { label: "Results", href: "/results" },
  { label: "Gallery", href: "/gallery" },
  { label: "Study Corner", href: "/study-corner" },
  { label: "Contact", href: "/contact" },
];

const PROGRAMME_LINKS = [
  { label: "Classes 1–5 (Primary)", href: "/#courses" },
  { label: "Classes 6–10 (Secondary)", href: "/#courses" },
  { label: "Classes 11–12 (HS)", href: "/#courses" },
  { label: "5-Level Spoken English", href: "/#courses" },
  { label: "Special Maths & Science", href: "/#courses" },
];

const focusRing =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-primary";

const linkClass = `text-primary-foreground/80 transition-colors hover:text-gold ${focusRing}`;

function ColumnHeading({ children }: { children: string }) {
  return (
    <h3 className="mb-3.5 text-xs font-bold uppercase tracking-[0.15em] text-gold">
      {children}
    </h3>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.78-3.91 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
    </svg>
  );
}

export function Footer() {
  const portalLinks = usePortalLinks();
  const currentYear = 2026;
  const { contact } = INSTITUTE;

  return (
    <footer className="mt-auto bg-primary text-primary-foreground">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-gold-deep via-gold to-gold-deep"
      />

      <div className="site-container pt-9 pb-7 sm:pt-12 sm:pb-7">
        <div className="grid grid-cols-2 gap-x-5 gap-y-7 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand Identity, Udyam & Social Media */}
          <div className="col-span-2 space-y-4 lg:col-span-4">
            <Link
              href="/"
              className={`inline-flex items-center gap-3 ${focusRing}`}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-xs">
                <img
                  src={INSTITUTE.logoPath}
                  alt="Siddhartha Institute crest"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-heading text-lg font-bold text-white">
                  {INSTITUTE.brandTitle}
                </span>
                <span className="text-xs font-medium text-gold">
                  {INSTITUTE.brandSubtitle} · {INSTITUTE.tagline}
                </span>
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-primary-foreground/75">
              Offline English coaching in Falakata for academic excellence,
              clear grammar logic, and confident spoken fluency since{" "}
              {INSTITUTE.establishedYear}.
            </p>

            <div className="flex flex-col gap-2">
              <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5">
                <ShieldCheck
                  className="h-4.5 w-4.5 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <p className="text-xs leading-snug">
                  <span className="block font-semibold text-white">
                    {INSTITUTE.isoStandard} Certified · Udyam Registered
                  </span>
                  <span className="font-mono text-[11px] text-primary-foreground/75">
                    ISO: {INSTITUTE.isoNumber} · {INSTITUTE.udyamNumber}
                  </span>
                </p>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="pt-1">
              <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-primary-foreground/60">
                Connect With Us
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Siddhartha Institute on Facebook"
                  className={`inline-flex h-9 items-center gap-2 rounded-lg border border-white/20 bg-white/8 px-3 text-xs font-semibold text-white transition-colors hover:border-gold hover:bg-white/15 ${focusRing}`}
                >
                  <FacebookIcon className="h-4 w-4 text-[#60A5FA]" />
                  <span>Facebook</span>
                </a>
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Siddhartha Institute on WhatsApp"
                  className={`inline-flex h-9 items-center gap-2 rounded-lg border border-white/20 bg-white/8 px-3 text-xs font-semibold text-white transition-colors hover:border-gold hover:bg-white/15 ${focusRing}`}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={contact.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Falakata campus on Google Maps"
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/20 bg-white/8 px-3 text-xs font-semibold text-white transition-colors hover:border-gold hover:bg-white/15 ${focusRing}`}
                >
                  <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Explore */}
          <nav aria-label="Explore" className="col-span-1 lg:col-span-2">
            <ColumnHeading>Explore</ColumnHeading>
            <ul className="space-y-2 text-[13px] sm:text-sm">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Programmes + Portal Access */}
          <div className="col-span-1 space-y-5 lg:col-span-2">
            <nav aria-label="Programmes">
              <ColumnHeading>Programmes</ColumnHeading>
              <ul className="space-y-2 text-[13px] sm:text-sm">
                {PROGRAMME_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <ColumnHeading>Portal Access</ColumnHeading>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={portalLinks.studentPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 rounded-lg border border-white/25 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-gold hover:text-gold ${focusRing}`}
                >
                  <span>Student</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={portalLinks.staffPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 rounded-lg border border-white/25 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-gold hover:text-gold ${focusRing}`}
                >
                  <span>Staff</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={portalLinks.adminPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 rounded-lg border border-white/25 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-gold hover:text-gold ${focusRing}`}
                >
                  <span>Admin</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Visit & Contact */}
          <div className="col-span-2 lg:col-span-4">
            <ColumnHeading>Visit &amp; Contact</ColumnHeading>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <address className="not-italic leading-relaxed">
                  {contact.fullAddress}
                </address>
              </li>
              <li>
                <a
                  href={`tel:${contact.phoneRaw}`}
                  className={`inline-flex items-center gap-3 font-semibold text-white hover:text-gold ${focusRing}`}
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">{contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className={`inline-flex items-center gap-3 break-all ${linkClass}`}
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>{contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">
                  Mon – Sun · 7:00 AM – 12:30 PM &amp; 3:00 PM – 8:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="mt-8 border-t border-white/15 pt-5 text-center sm:text-left">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:justify-between sm:pr-16">
            <p className="text-xs text-primary-foreground/75">
              © {currentYear} {INSTITUTE.brandTitle} ({INSTITUTE.brandSubtitle}
              ). All rights reserved.
            </p>
            <nav aria-label="Legal">
              <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-semibold sm:justify-end">
                {LEGAL_DOCUMENTS.map((doc) => (
                  <li key={doc.slug}>
                    <Link href={doc.href} className={linkClass}>
                      {doc.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <p className="mx-auto mt-2.5 max-w-[260px] text-[11px] leading-relaxed text-primary-foreground/55 sm:mx-0 sm:max-w-none">
            Private offline coaching institute in Falakata, Alipurduar. Board and
            university names indicate syllabus support only.
          </p>
        </div>
      </div>
    </footer>
  );
}
