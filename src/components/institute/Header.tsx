"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Menu,
  Phone,
  ShieldCheck,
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
import { WhatsAppIcon } from "./WhatsAppIcon";

interface HeaderProps {
  onOpenLogin: (role: PortalRole) => void;
}

const NAV_LINKS = [
  { label: "Courses", href: "/#courses" },
  { label: "About", href: "/about" },
  { label: "Results", href: "/results" },
  { label: "Gallery", href: "/gallery" },
  { label: "Study Corner", href: "/study-corner" },
  { label: "Contact", href: "/contact" },
] as const;

function isCurrentNavItem(href: string, pathname: string) {
  if (href.startsWith("/#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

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

  function triggerStudentLogin() {
    setLoginMenuOpen(false);
    setMobileOpen(false);
    onOpenLogin("student");
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md shadow-[0_2px_18px_-6px_rgba(15,43,91,0.08)]">
      <div className="site-container flex h-15 sm:h-[68px] items-center justify-between gap-3">
        {/* Left Zone: Brand Crest + Left-Aligned Navigation */}
        <div className="flex items-center gap-3 lg:gap-4 xl:gap-6 min-w-0">
          <Link
            href="/"
            className="group flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 rounded-lg"
          >
            <img
              src={INSTITUTE.logoPath}
              alt="Siddhartha Institute for English official crest"
              referrerPolicy="no-referrer"
              className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 object-contain transition-transform duration-200 group-hover:scale-[1.04]"
            />
            <span className="flex flex-col leading-tight">
              <span className="font-heading text-[15px] sm:text-[16.5px] font-bold tracking-tight text-slate-950 group-hover:text-primary transition-colors">
                Siddhartha Institute
              </span>
              <span className="text-[10.5px] sm:text-[11px] font-semibold text-gold-deep tracking-wide">
                for English · Advance English
              </span>
            </span>
          </Link>

          <span
            aria-hidden="true"
            className="hidden lg:block h-7 w-px bg-slate-200 shrink-0"
          />

          {/* Left-Aligned Single-Line Navigation Links (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-1.5"
          >
            {NAV_LINKS.map((item) => {
              const isActive = isCurrentNavItem(item.href, pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative rounded-lg px-2.5 xl:px-3 py-2 text-[13px] xl:text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30",
                    isActive
                      ? "bg-surface-mist text-primary font-semibold shadow-[inset_0_-2px_0_0_var(--primary)]"
                      : "text-slate-600 hover:bg-surface-subtle hover:text-primary",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Zone: Login Dropdown + Primary CTA (Desktop) & Mobile Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Desktop Portal Login Dropdown */}
          <div className="relative hidden lg:block" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLoginMenuOpen((prev) => !prev)}
              aria-expanded={loginMenuOpen}
              aria-haspopup="menu"
              className={cn(
                "inline-flex h-9.5 items-center gap-1.5 rounded-lg border px-3 xl:px-3.5 text-[13px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer",
                loginMenuOpen
                  ? "border-primary bg-surface-mist text-primary"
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
                className="absolute right-0 mt-2.5 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-editorial animate-scale-in origin-top-right"
              >
                <p className="px-3 pt-1.5 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-100">
                  Institute Portal Access
                </p>
                <div className="mt-1 space-y-1">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={triggerStudentLogin}
                    className="flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-surface-subtle cursor-pointer group"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-gold-deep group-hover:bg-primary group-hover:text-white transition-colors">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <span className="flex flex-col min-w-0">
                      <span className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-900">
                          Student Login
                        </span>
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-900">
                          Under Dev
                        </span>
                      </span>
                      <span className="text-xs text-slate-500">
                        Portal currently under development
                      </span>
                    </span>
                  </button>

                  <a
                    href={INSTITUTE.adminPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    onClick={() => setLoginMenuOpen(false)}
                    className="flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-surface-subtle group"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-mist text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <ShieldCheck className="h-4 w-4" />
                    </span>
                    <span className="flex flex-1 flex-col min-w-0">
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
            className="hidden lg:inline-flex h-9.5 items-center justify-center rounded-lg bg-primary px-3.5 xl:px-4 text-[13px] font-semibold text-white shadow-[0_4px_14px_-4px_rgba(15,43,91,0.45)] hover:bg-navy-deep transition-all whitespace-nowrap shrink-0"
          >
            Apply / Enquire
          </Link>

          {/* Mobile Drawer Trigger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-900 hover:bg-surface-subtle transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>

            <SheetContent
              side="left"
              className="!w-[88vw] max-w-[360px] bg-white p-0 flex flex-col border-r border-slate-200"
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
                    <SheetTitle className="font-heading text-sm font-bold leading-snug normal-case tracking-normal text-slate-900">
                      Siddhartha Institute
                    </SheetTitle>
                    <SheetDescription className="text-xs text-gold-deep font-semibold">
                      Advance English · Falakata
                    </SheetDescription>
                  </div>
                </div>
              </SheetHeader>

              <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 py-4">
                {/* Left-Aligned Mobile Nav Links */}
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col gap-1"
                >
                  {NAV_LINKS.map((item) => {
                    const isActive = isCurrentNavItem(item.href, pathname);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex min-h-11 items-center justify-between rounded-xl px-3.5 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                          isActive
                            ? "bg-surface-mist text-primary font-semibold"
                            : "text-slate-800 hover:bg-surface-subtle hover:text-primary",
                        )}
                      >
                        <span>{item.label}</span>
                        <ChevronRight
                          className={cn(
                            "h-4 w-4",
                            isActive ? "text-primary" : "text-slate-400",
                          )}
                        />
                      </Link>
                    );
                  })}
                </nav>

                {/* Portal Login (Student & Admin) */}
                <div className="flex flex-col gap-2.5 border-t border-slate-200 pt-4">
                  <p className="px-1 text-xs font-semibold text-slate-500">
                    Institute Portal Login
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={triggerStudentLogin}
                      className="flex flex-col items-center justify-center gap-1 rounded-xl border border-slate-200 bg-surface-subtle px-2.5 py-3 text-center hover:border-primary/40 hover:bg-surface-mist transition-colors cursor-pointer min-h-[76px]"
                    >
                      <GraduationCap className="h-4.5 w-4.5 text-primary" />
                      <span className="text-xs font-semibold text-slate-900">
                        Student
                      </span>
                      <span className="text-[10px] font-medium text-amber-800">
                        Under Development
                      </span>
                    </button>

                    <a
                      href={INSTITUTE.adminPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="flex flex-col items-center justify-center gap-1 rounded-xl border border-slate-200 bg-surface-subtle px-2.5 py-3 text-center hover:border-primary/40 hover:bg-surface-mist transition-colors min-h-[76px]"
                    >
                      <ShieldCheck className="h-4.5 w-4.5 text-primary" />
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900">
                        <span>Admin</span>
                        <ArrowUpRight className="h-3 w-3 text-slate-400" />
                      </span>
                      <span className="text-[10px] font-medium text-slate-500">
                        Portal Login
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Drawer Footer Quick Actions */}
              <div className="flex flex-col gap-2 border-t border-slate-200 bg-surface-subtle px-4 py-3">
                <Link
                  href="/#admissions"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-white shadow-[0_6px_18px_-6px_rgba(15,43,91,0.5)] transition-colors hover:bg-navy-deep"
                >
                  Apply / Enquire
                </Link>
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
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-white border border-slate-200 px-3 text-xs font-semibold text-slate-800 hover:border-emerald-300 hover:text-emerald-800 transition-colors"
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
