"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Images,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { INSTITUTE } from "@/data/institute";
import { usePortalLinks } from "@/lib/portal-links";
import { WhatsAppIcon } from "./WhatsAppIcon";

const NAV_LINKS = [
  { label: "Courses", href: "/#courses", icon: BookOpen },
  { label: "About", href: "/about", icon: Users },
  { label: "Results", href: "/results", icon: Award },
  { label: "Gallery", href: "/gallery", icon: Images },
  { label: "Study Corner", href: "/study-corner", icon: Sparkles },
  { label: "Contact", href: "/contact", icon: MapPin },
] as const;

function isCurrentNavItem(href: string, pathname: string) {
  if (href.startsWith("/#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const portalLinks = usePortalLinks();
  const [loginMenuOpen, setLoginMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 10);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setLoginMenuOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setLoginMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b transition-all duration-300",
        isScrolled
          ? "border-slate-200/95 bg-white/90 backdrop-blur-xl shadow-[0_10px_30px_-14px_rgba(15,43,91,0.16)]"
          : "border-slate-200/80 bg-white/95 backdrop-blur-md shadow-[0_2px_16px_-6px_rgba(15,43,91,0.06)]",
      )}
    >
      {/* Subtle Top Institutional Hairline */}
      <div
        aria-hidden="true"
        className="h-[2.5px] w-full bg-gradient-to-r from-primary via-cobalt to-gold"
      />

      <div className="site-container flex h-15 items-center justify-between gap-3 sm:h-[66px]">
        {/* Left Zone: Brand Crest + Segmented Navigation */}
        <div className="flex min-w-0 items-center gap-3 lg:gap-4 xl:gap-5">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 sm:gap-3"
          >
            <img
              src={INSTITUTE.logoPath}
              alt="Siddhartha Institute for English official crest"
              referrerPolicy="no-referrer"
              className="h-9 w-9 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10"
            />
            <span className="flex flex-col leading-tight">
              <span className="font-heading text-[15px] font-bold tracking-tight text-slate-950 transition-colors group-hover:text-primary sm:text-[16.5px]">
                Siddhartha Institute
              </span>
              <span className="text-[10.5px] font-semibold tracking-wide text-gold-deep sm:text-[11px]">
                for English · Advance English
              </span>
            </span>
          </Link>

          {/* Desktop Segmented Pill Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 rounded-full border border-slate-200/80 bg-surface-subtle/80 p-1 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = isCurrentNavItem(item.href, pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 xl:px-3.5 xl:text-[13.5px]",
                    isActive
                      ? "bg-white font-semibold text-primary shadow-[0_2px_8px_-2px_rgba(15,43,91,0.12)] ring-1 ring-slate-200/80"
                      : "font-medium text-slate-600 hover:bg-white/75 hover:text-primary",
                  )}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-gold"
                    />
                  )}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Zone: Login Dropdown + Primary CTA (Desktop) & Mobile Controls */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Desktop Portal Login Dropdown */}
          <div className="relative hidden lg:block" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLoginMenuOpen((prev) => !prev)}
              aria-expanded={loginMenuOpen}
              aria-haspopup="menu"
              className={cn(
                "inline-flex h-9.5 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 text-[13px] font-semibold transition-all duration-200",
                loginMenuOpen
                  ? "border-primary bg-surface-mist text-primary shadow-xs"
                  : "border-slate-200 bg-white text-slate-800 hover:border-primary/40 hover:bg-surface-subtle hover:text-primary",
              )}
            >
              <span>Login</span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 text-slate-500 transition-transform duration-200",
                  loginMenuOpen && "rotate-180 text-primary",
                )}
              />
            </button>

            {loginMenuOpen && (
              <div
                role="menu"
                aria-label="Portal login options"
                className="animate-scale-in absolute right-0 mt-2.5 w-72 origin-top-right rounded-2xl border border-slate-200 bg-white p-2 shadow-editorial"
              >
                <p className="border-b border-slate-100 px-3 pt-1.5 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Institute Portal Access
                </p>
                <div className="mt-1 space-y-1">
                  <a
                    href={portalLinks.studentPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    onClick={() => setLoginMenuOpen(false)}
                    className="group flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-surface-subtle"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-gold-deep transition-colors group-hover:bg-primary group-hover:text-white">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="flex items-center justify-between gap-1 text-sm font-semibold text-slate-900 group-hover:text-primary">
                        <span>Student Login</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-primary" />
                      </span>
                      <span className="text-xs text-slate-500">
                        Attendance, notes &amp; scorecards
                      </span>
                    </span>
                  </a>

                  <a
                    href={portalLinks.staffPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    onClick={() => setLoginMenuOpen(false)}
                    className="group flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-surface-subtle"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 transition-colors group-hover:bg-primary group-hover:text-white">
                      <Briefcase className="h-4 w-4" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="flex items-center justify-between gap-1 text-sm font-semibold text-slate-900 group-hover:text-primary">
                        <span>Staff / Faculty</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-primary" />
                      </span>
                      <span className="text-xs text-slate-500">
                        Teacher dashboard &amp; batches
                      </span>
                    </span>
                  </a>

                  <a
                    href={portalLinks.adminPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    onClick={() => setLoginMenuOpen(false)}
                    className="group flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-surface-subtle"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-mist text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <ShieldCheck className="h-4 w-4" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="flex items-center justify-between gap-1 text-sm font-semibold text-slate-900 group-hover:text-primary">
                        <span>Admin Login</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-primary" />
                      </span>
                      <span className="text-xs text-slate-500">
                        Academic management portal
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Primary CTA */}
          <Link
            href="/#admissions"
            className="group hidden h-9.5 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-4 text-[13px] font-semibold text-white shadow-[0_6px_18px_-6px_rgba(15,43,91,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-deep lg:inline-flex xl:px-4.5"
          >
            <span>Apply / Enquire</span>
            <ArrowRight
              aria-hidden="true"
              className="h-3.5 w-3.5 text-gold transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>

          {/* Mobile Drawer Trigger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 shadow-2xs transition-all hover:border-primary/40 hover:bg-surface-subtle hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>

            <SheetContent
              side="left"
              className="!w-[88vw] max-w-[360px] flex flex-col gap-0 border-r border-slate-200 bg-white p-0"
            >
              {/* Top Accent Bar */}
              <div
                aria-hidden="true"
                className="h-1.5 w-full shrink-0 bg-gradient-to-r from-primary via-cobalt to-gold"
              />

              {/* Brand Header */}
              <SheetHeader className="border-b border-slate-200 bg-gradient-to-br from-surface-subtle to-white px-5 py-4 text-left">
                <div className="flex items-center gap-3 pr-8">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-white p-1 shadow-xs">
                    <img
                      src={INSTITUTE.logoPath}
                      alt="Siddhartha Institute for English official crest"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <SheetTitle className="font-heading text-[15px] font-bold leading-snug normal-case tracking-normal text-slate-950">
                      Siddhartha Institute
                    </SheetTitle>
                    <SheetDescription className="text-[11.5px] font-semibold text-gold-deep">
                      Advance English · Falakata
                    </SheetDescription>
                    <span className="mt-1 inline-block rounded-full bg-primary/8 px-2 py-0.5 text-[10px] font-semibold text-primary">
                      Est. {INSTITUTE.establishedYear} · {INSTITUTE.isoStandard}
                    </span>
                  </div>
                </div>
              </SheetHeader>

              <div className="no-scrollbar flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-4 py-4">
                {/* Icon-Paired Mobile Navigation Links */}
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col gap-1.5"
                >
                  {NAV_LINKS.map((item, idx) => {
                    const isActive = isCurrentNavItem(item.href, pathname);
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setMobileOpen(false)}
                        style={{ animationDelay: `${idx * 35}ms` }}
                        className={cn(
                          "animate-fade-up group flex min-h-11.5 items-center justify-between rounded-xl px-3 py-2 text-[14.5px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                          isActive
                            ? "bg-primary font-semibold text-white shadow-[0_8px_20px_-8px_rgba(15,43,91,0.45)]"
                            : "font-medium text-slate-800 hover:bg-surface-subtle hover:text-primary",
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={cn(
                              "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors",
                              isActive
                                ? "bg-white/15 text-gold"
                                : "bg-surface-subtle text-primary/80 group-hover:bg-white group-hover:text-primary",
                            )}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span>{item.label}</span>
                        </span>
                        <ChevronRight
                          className={cn(
                            "h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5",
                            isActive ? "text-gold" : "text-slate-400",
                          )}
                        />
                      </Link>
                    );
                  })}
                </nav>

                {/* Portal Login (Student, Staff & Admin) */}
                <div className="flex flex-col gap-2.5 border-t border-slate-200 pt-4">
                  <p className="px-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Institute Portal Access
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    <a
                      href={portalLinks.studentPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="group flex min-h-[78px] flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-surface-subtle/80 px-2 py-2.5 text-center transition-all hover:border-primary/40 hover:bg-white hover:shadow-xs"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100/80 text-gold-deep transition-colors group-hover:bg-primary group-hover:text-white">
                        <GraduationCap className="h-4 w-4" />
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-[11.5px] font-semibold text-slate-900">
                        <span>Student</span>
                        <ArrowUpRight className="h-3 w-3 text-slate-400 group-hover:text-primary" />
                      </span>
                    </a>

                    <a
                      href={portalLinks.staffPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="group flex min-h-[78px] flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-surface-subtle/80 px-2 py-2.5 text-center transition-all hover:border-primary/40 hover:bg-white hover:shadow-xs"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100/70 text-emerald-700 transition-colors group-hover:bg-primary group-hover:text-white">
                        <Briefcase className="h-4 w-4" />
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-[11.5px] font-semibold text-slate-900">
                        <span>Staff</span>
                        <ArrowUpRight className="h-3 w-3 text-slate-400 group-hover:text-primary" />
                      </span>
                    </a>

                    <a
                      href={portalLinks.adminPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="group flex min-h-[78px] flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-surface-subtle/80 px-2 py-2.5 text-center transition-all hover:border-primary/40 hover:bg-white hover:shadow-xs"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-mist text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                        <ShieldCheck className="h-4 w-4" />
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-[11.5px] font-semibold text-slate-900">
                        <span>Admin</span>
                        <ArrowUpRight className="h-3 w-3 text-slate-400 group-hover:text-primary" />
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Drawer Footer Quick Actions */}
              <div className="flex flex-col gap-2.5 border-t border-slate-200 bg-surface-subtle px-4 py-3.5">
                <Link
                  href="/#admissions"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(15,43,91,0.5)] transition-all hover:bg-navy-deep"
                >
                  <span>Apply / Enquire</span>
                  <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
                </Link>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${INSTITUTE.contact.phoneRaw}`}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-primary shadow-2xs transition-colors hover:border-primary/40"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call Campus</span>
                  </a>
                  <a
                    href={INSTITUTE.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:border-emerald-300 hover:text-emerald-800"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
