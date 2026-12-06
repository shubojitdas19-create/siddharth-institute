"use client";

import {
  ArrowUpRight,
  Clock,
  GraduationCap,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { INSTITUTE } from "@/data/institute";
import { WhatsAppIcon } from "./WhatsAppIcon";

export type PortalRole = "student" | "admin";

interface LoginModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialRole: PortalRole;
}

const PLANNED_STUDENT_FEATURES = [
  "Monthly Attendance & Classroom Performance",
  "Class-Wise Grammar Notes & Practice Sheets",
  "Semester & Board Mock Test Scorecards",
] as const;

export function LoginModal({
  open,
  onOpenChange,
}: LoginModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl border border-slate-200 bg-white p-0 overflow-hidden sm:max-w-[440px] max-h-[90dvh] flex flex-col gap-0 shadow-2xl">
        {/* Regal Top Brand Bar */}
        <div className="h-1.5 w-full shrink-0 bg-gradient-to-r from-primary via-cobalt to-gold" />

        {/* Modal Header */}
        <div className="bg-surface-subtle border-b border-slate-200 px-5 pt-4 pb-4 shrink-0">
          <div className="flex items-center justify-between gap-2 pr-10 mb-2.5">
            <div className="flex items-center gap-2">
              <img
                src={INSTITUTE.logoPath}
                alt="Siddhartha Institute official crest"
                referrerPolicy="no-referrer"
                className="h-8 w-8 shrink-0 object-contain"
              />
              <span className="text-xs font-semibold text-gold-deep">
                {INSTITUTE.brandTitle}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900 shrink-0">
              <Clock className="h-3 w-3" aria-hidden="true" />
              Under Development
            </span>
          </div>

          <DialogHeader className="text-left space-y-1">
            <DialogTitle className="flex items-center gap-2 font-heading text-xl font-semibold tracking-normal normal-case text-slate-900">
              <GraduationCap className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
              <span>Student Login</span>
            </DialogTitle>
            <DialogDescription className="text-[13px] text-slate-600 leading-relaxed">
              The online Student Portal is currently{" "}
              <span className="font-semibold text-slate-900">
                under development
              </span>
              . We are building a dedicated space for enrolled students in Falakata.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="px-5 py-4 bg-white space-y-4 overflow-y-auto">
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
            <p className="font-semibold text-slate-900">
              Need notes, batch timings, or test updates right now?
            </p>
            <p className="mt-1 text-slate-700">
              Please reach out directly to Siddhartha Sir on WhatsApp or visit our
              Subhash Pally, Falakata classroom desk.
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-500">
              Upcoming in Student Portal
            </p>
            <ul className="space-y-2">
              {PLANNED_STUDENT_FEATURES.map((item) => (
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <a
              href={INSTITUTE.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors"
            >
              <WhatsAppIcon variant="mono" className="h-4 w-4" />
              <span>WhatsApp Desk</span>
            </a>
            <a
              href={`tel:${INSTITUTE.contact.phoneRaw}`}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:border-primary hover:text-primary transition-colors"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Campus</span>
            </a>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3 text-xs text-slate-500">
            <a
              href={INSTITUTE.adminPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Admin Portal Login</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="cursor-pointer font-semibold text-slate-600 hover:text-slate-900"
            >
              Close
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
