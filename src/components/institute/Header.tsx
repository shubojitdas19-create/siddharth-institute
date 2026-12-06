"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Menu,
  MessageSquare,
  Phone,
  ShieldCheck,
  UserCheck,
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
import type { PortalRole } from "./LoginModal";

interface HeaderProps {
  onOpenLogin: (role: PortalRole) => void;
}

const NAV_LINKS = [
  { label: "Courses", href: "/#courses" },
  { label: "Admissions", href: "/#admissions" },
  { label: "About & Faculty", href: "/about" },
  { label: "Results", href: "/results" },
  { label: "Gallery", href: "/gallery" },
  { label: "Study Corner", href: "/study-corner" },
  { label: "Contact", href: "/contact" },
] as const;

const LOGIN_ROLES: {
  role: PortalRole;
  label: string;
  shortLabel: string;
  caption: string;
  icon: typeof GraduationCap;
}[] = [
  {
    role: "student",
    label: "Student Login",
    shortLabel: "Student",
    caption: "Notes, attendance & test scores",
    icon: GraduationCap,
  },
  {
    role: "teacher",
    label: "Teacher Login",
    shortLabel: "Teacher",
    caption: "Batch rosters & evaluations",
    icon: UserCheck,
  },
  {
    role: "admin",
    label: "Admin Login",
    shortLabel: "Admin",
    caption: "Admissions & institute records",
    icon: ShieldCheck,
  },
];

export function Header({ onOpenLogin }: HeaderProps) {
  const pathname = usePathname();
  const [loginMenuOpen, setLoginMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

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

  function triggerPortalLogin(role: PortalRole) {
    setLoginMenuOpen(false);
    setMobileOpen(false);
    onOpenLogin(role);
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/90 bg-white/95 backdrop-blur-md shadow-[0_2px_16px_-6px_rgba(15,43,91,0.07)]">
      <div className="mx-auto flex h-16 sm:h-[72px] w-full max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Official Crest & Refined Brand Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 rounded-lg"
        >
          <img
            src={INSTITUTE.logoPath}
            alt="Siddhartha Institute for English official crest"
            referrerPolicy="no-referrer"
            className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 object-contain transition-transform duration-200 group-hover:scale-[1.03]"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-heading text-[15.5px] sm:text-[17.5px] font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
              Siddhartha Institute
            </span>
            <span className="text-[10.5px] sm:text-[11px] font-semibold text-gold-deep tracking-wide">
              for English · Advance English
            </span>
          </span>
        </Link>

        {/* Zone 2: Clean Single-Line Navigation Links (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13.5px] font-medium text-slate-700"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href.startsWith("/#")
                ? false
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                data-active={isActive ? "true" : "false"}
                className={cn(
                  "editorial-link py-1.5 whitespace-nowrap shrink-0 transition-colors",
                  isActive
                    ? "text-primary font-semibold"
                    : "hover:text-primary",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Login Dropdown + Primary CTA (Desktop) & Mobile Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Desktop Role Login Dropdown */}
          <div className="relative hidden md:block" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLoginMenuOpen((prev) => !prev)}
              aria-expanded={loginMenuOpen}
              aria-haspopup="menu"
              className={cn(
                "inline-flex h-10 items-center gap-1.5 rounded-lg border px-3.5 text-[13.5px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer",
                loginMenuOpen
                  ? "border-primary bg-surface-mist text-primary"
                  : "border-slate-200 bg-white text-slate-800 hover:border-primary/35 hover:bg-surface-subtle hover:text-primary",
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
                className="absolute right-0 mt-2.5 w-68 rounded-xl border border-slate-200 bg-white p-2 shadow-editorial animate-scale-in origin-top-right"
              >
                <p className="px-3 pt-1.5 pb-2 text-[11px] font-semibold text-slate-500 border-b border-slate-100">
                  Institute Portal Access
                </p>
                <div className="mt-1 space-y-0.5">
                  {LOGIN_ROLES.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.role}
                        type="button"
                        role="menuitem"
                        onClick={() => triggerPortalLogin(item.role)}
                        className="flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-surface-subtle cursor-pointer group"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-mist text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="flex flex-col">
                          <span className="text-sm font-semibold text-slate-900">
                            {item.label}
                          </span>
                          <span className="text-xs text-slate-500">
                            {item.caption}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Primary CTA */}
          <Link
            href="/#admissions"
            className="hidden sm:inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4.5 text-[13.5px] font-semibold text-white shadow-[0_4px_14px_-4px_rgba(15,43,91,0.45)] hover:bg-navy-deep transition-all whitespace-nowrap shrink-0"
          >
            Apply / Enquire
          </Link>

          {/* Mobile Drawer Trigger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-900 hover:bg-surface-subtle transition-colors cursor-pointer"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[88vw] max-w-[370px] bg-white p-0 flex flex-col border-l border-slate-200"
            >
              {/* Brand Header */}
              <SheetHeader className="border-b border-slate-200 bg-surface-subtle px-5 py-4 text-left">
                <div className="flex items-center gap-3 pr-8">
                  <img
                    src={INSTITUTE.logoPath}
                    alt="Siddhartha Institute for English official crest"
                    referrerPolicy="no-referrer"
                    className="h-10 w-10 shrink-0 object-contain"
                  />
                  <div className="min-w-0">
                    <SheetTitle className="font-heading text-[16px] font-bold normal-case tracking-normal text-slate-900 truncate">
                      {INSTITUTE.brandTitle}
                    </SheetTitle>
                    <SheetDescription className="text-xs text-gold-deep font-semibold">
                      Advance English · Falakata
                    </SheetDescription>
                  </div>
                </div>
              </SheetHeader>

              <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
                {/* Primary Nav Links */}
                <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-slate-100">
                  {NAV_LINKS.map((item) => {
                    const isActive =
                      !item.href.startsWith("/#") && pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex min-h-[48px] items-center justify-between px-1 text-[15px] font-medium transition-colors",
                          isActive
                            ? "text-primary font-semibold"
                            : "text-slate-800 hover:text-primary",
                        )}
                      >
                        <span>{item.label}</span>
                        <ChevronRight className="h-4 w-4 text-slate-400" />
                      </Link>
                    );
                  })}
                </nav>

                {/* Mobile Primary CTA */}
                <Link
                  href="/#admissions"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-12 w-full items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_6px_18px_-6px_rgba(15,43,91,0.5)] hover:bg-navy-deep transition-colors"
                >
                  Apply / Enquire for Offline Batch
                </Link>

                {/* Role-Based Portal Login (Compact 3-column mobile cards) */}
                <div className="border-t border-slate-200 pt-5 space-y-3">
                  <p className="text-xs font-semibold text-slate-500">
                    Institute Portal Login
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {LOGIN_ROLES.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.role}
                          type="button"
                          onClick={() => triggerPortalLogin(item.role)}
                          className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-surface-subtle px-2 py-3 text-center hover:border-primary/40 hover:bg-surface-mist transition-colors cursor-pointer min-h-[72px]"
                        >
                          <Icon className="h-4.5 w-4.5 text-primary" />
                          <span className="text-xs font-semibold text-slate-900">
                            {item.shortLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Drawer Footer Quick Actions */}
              <div className="border-t border-slate-200 bg-surface-subtle px-5 py-4 space-y-3">
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${INSTITUTE.contact.phoneRaw}`}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-white border border-slate-200 px-3 text-xs font-semibold text-primary hover:border-primary/40 transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call Campus</span>
                  </a>
                  <a
                    href={INSTITUTE.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-white border border-slate-200 px-3 text-xs font-semibold text-slate-800 hover:border-primary/40 hover:text-primary transition-colors"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
                <p className="text-[11px] text-slate-500 text-center">
                  {INSTITUTE.contact.shortAddress}
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
