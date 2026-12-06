"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { INSTITUTE } from "@/data/institute";

export type PortalRole = "student" | "teacher" | "admin";

interface LoginModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialRole: PortalRole;
}

const ROLE_CONFIG: Record<
  PortalRole,
  {
    label: string;
    shortLabel: string;
    heading: string;
    subtitle: string;
    idLabel: string;
    idPlaceholder: string;
    demoId: string;
    modules: string[];
  }
> = {
  student: {
    label: "Student Login",
    shortLabel: "Student",
    heading: "Student Academic Portal",
    subtitle:
      "View offline batch schedules, grammar worksheets, semester mock scores & attendance.",
    idLabel: "Student ID or Registered Email",
    idPlaceholder: "e.g., SIE-2026-041 or student@email.com",
    demoId: "SIE-2026-041",
    modules: [
      "Monthly Attendance & Classroom Performance",
      "Class-Wise Grammar Notes & Practice Sheets",
      "Semester / Board Mock Test Scorecard",
    ],
  },
  teacher: {
    label: "Teacher Login",
    shortLabel: "Teacher",
    heading: "Faculty & Mentor Portal",
    subtitle:
      "Manage daily batch attendance, student progress reports, and study resources.",
    idLabel: "Faculty Email or Staff ID",
    idPlaceholder: "e.g., bhuimalisiddhartha5@gmail.com",
    demoId: "FAC-SIE-01",
    modules: [
      "Daily Batch Attendance & Lesson Logs",
      "Student Evaluation & Parent Meeting Notes",
      "Study Corner Material & Homework Uploads",
    ],
  },
  admin: {
    label: "Admin Login",
    shortLabel: "Admin",
    heading: "Administration Portal",
    subtitle:
      "Manage Falakata offline admissions, Class 5 mediums, Class 11 semesters & certificates.",
    idLabel: "Administrator Email or ID",
    idPlaceholder: "e.g., admin@siddharthainstitute.in",
    demoId: "ADM-SIE-2026",
    modules: [
      "Offline Seat Inquiries & Batch Allocation",
      "Class 5 Medium & Class 11 Semester Rosters",
      "Annual Award Records & Certificates",
    ],
  },
};

export function LoginModal({ open, onOpenChange, initialRole }: LoginModalProps) {
  const [role, setRole] = useState<PortalRole>(initialRole);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [previewUser, setPreviewUser] = useState<string | null>(null);

  const current = ROLE_CONFIG[role];

  function handleRoleSwitch(nextRole: PortalRole) {
    setRole(nextRole);
    setError(null);
    setPreviewUser(null);
  }

  function handleDemoFill() {
    setIdentifier(current.demoId);
    setPassword("Advance@2026");
    setError(null);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const trimmedId = identifier.trim();
    if (!trimmedId) {
      setError(`Please enter your ${current.idLabel.toLowerCase()}.`);
      return;
    }
    if (password.trim().length < 4) {
      setError("Please enter a valid password (at least 4 characters).");
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setPreviewUser(trimmedId);
    }, 500);
  }

  function handleReset() {
    setPreviewUser(null);
    setIdentifier("");
    setPassword("");
    setError(null);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl border border-slate-200 bg-white p-0 overflow-hidden sm:max-w-[468px] shadow-2xl">
        {/* Regal Top Brand Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-primary via-cobalt to-gold" />

        {/* Modal Header */}
        <div className="bg-surface-subtle border-b border-slate-200 px-6 pt-5 pb-5">
          <div className="flex items-center gap-3 pr-8 mb-3">
            <img
              src={INSTITUTE.logoPath}
              alt="Siddhartha Institute official crest"
              referrerPolicy="no-referrer"
              className="h-9 w-9 shrink-0 object-contain"
            />
            <span className="text-xs font-semibold text-gold-deep">
              {INSTITUTE.brandTitle} · Portal Access
            </span>
          </div>

          <DialogHeader className="text-left space-y-1">
            <DialogTitle className="font-heading text-2xl font-semibold tracking-normal normal-case text-slate-900">
              {current.heading}
            </DialogTitle>
            <DialogDescription className="text-sm text-slate-600 leading-relaxed">
              {current.subtitle}
            </DialogDescription>
          </DialogHeader>

          {/* Role Switcher Segmented Control */}
          <div
            className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-white p-1 border border-slate-200"
            role="tablist"
            aria-label="Select portal role"
          >
            {(["student", "teacher", "admin"] as PortalRole[]).map((tabRole) => {
              const active = role === tabRole;
              const Icon =
                tabRole === "student"
                  ? GraduationCap
                  : tabRole === "teacher"
                  ? UserCheck
                  : ShieldCheck;
              return (
                <button
                  key={tabRole}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleRoleSwitch(tabRole)}
                  className={cn(
                    "flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer",
                    active
                      ? "bg-primary text-white shadow-xs"
                      : "text-slate-600 hover:text-primary hover:bg-surface-subtle",
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{ROLE_CONFIG[tabRole].shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="px-6 py-6 bg-white">
          {previewUser ? (
            <div className="space-y-5 animate-fade-up">
              <div className="rounded-xl border border-primary/20 bg-surface-mist/70 p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-900">
                      {current.label} — Frontend UI Preview Active
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Signed in preview as{" "}
                      <span className="font-mono font-semibold text-primary">
                        {previewUser}
                      </span>
                      . Official login credentials are issued in person at our
                      Subhash Pally, Falakata desk upon batch enrollment.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-500">
                  Included in the {current.shortLabel} Workspace
                </p>
                <ul className="space-y-2">
                  {current.modules.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-slate-800 rounded-lg border border-slate-200 bg-surface-subtle px-3.5 py-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-gold shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="w-full sm:flex-1 h-11 rounded-lg bg-primary px-4 text-sm font-semibold text-white hover:bg-navy-deep transition-colors cursor-pointer"
                >
                  Return to Website
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto h-11 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-surface-subtle transition-colors cursor-pointer"
                >
                  Switch Role
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="space-y-1.5">
                <label
                  htmlFor="portal-identifier"
                  className="block text-xs font-semibold text-slate-800"
                >
                  {current.idLabel}
                </label>
                <input
                  id="portal-identifier"
                  type="text"
                  autoComplete="username"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={current.idPlaceholder}
                  className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="portal-password"
                    className="block text-xs font-semibold text-slate-800"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={handleDemoFill}
                    className="text-xs font-semibold text-cobalt hover:underline cursor-pointer"
                  >
                    Fill Demo Credentials
                  </button>
                </div>
                <div className="relative">
                  <input
                    id="portal-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter portal password"
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-3.5 pr-11 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-0.5">
                <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 accent-primary"
                  />
                  <span>Keep me signed in on this device</span>
                </label>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-destructive/25 bg-destructive/5 px-3.5 py-2.5 text-xs font-medium text-destructive"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_6px_16px_-6px_rgba(15,43,91,0.5)] hover:bg-navy-deep transition-colors disabled:opacity-65 cursor-pointer"
              >
                <Lock className="h-4 w-4" />
                <span>
                  {submitting
                    ? "Opening Portal Preview..."
                    : `Sign In to ${current.shortLabel} Portal`}
                </span>
              </button>

              <p className="text-center text-xs text-slate-500 leading-relaxed pt-1">
                Need your offline batch login ID? Call our Falakata office at{" "}
                <a
                  href={`tel:${INSTITUTE.contact.phoneRaw}`}
                  className="font-semibold text-primary hover:underline tabular-nums"
                >
                  {INSTITUTE.contact.phoneDisplay}
                </a>
                .
              </p>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
