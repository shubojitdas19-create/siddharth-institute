"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  COURSE_TRACKS,
  getAdmissionOptionsByTrack,
  type TrackId,
} from "@/data/batches";
import { INSTITUTE } from "@/data/institute";
import { cn } from "@/lib/utils";

interface AdmissionsSectionProps {
  track: TrackId;
  batchId: string;
  syncedLabel: string | null;
  formResetKey: number;
  onTrackChange: (track: TrackId) => void;
  onBatchChange: (batchId: string) => void;
}

interface SubmittedInquiry {
  refCode: string;
  studentName: string;
  guardianPhone: string;
  trackLabel: string;
  batchLabel: string;
  currentSchool: string;
  message: string;
}

const MOBILE_TRACK_LABELS: Record<TrackId, string> = {
  academic: "Academic (1–12)",
  spoken: "Spoken (5 Lvl)",
  special: "Math & Sci",
};

export function AdmissionsSection({
  track,
  batchId,
  syncedLabel,
  formResetKey,
  onTrackChange,
  onBatchChange,
}: AdmissionsSectionProps) {
  const [studentName, setStudentName] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");
  const [currentSchool, setCurrentSchool] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedState, setSubmittedState] = useState<{
    key: number;
    inquiry: SubmittedInquiry;
  } | null>(null);

  const submitted =
    submittedState && submittedState.key === formResetKey
      ? submittedState.inquiry
      : null;

  const trackOptions = useMemo(() => getAdmissionOptionsByTrack(track), [track]);

  const groupedOptions = useMemo(() => {
    const groups = new Map<string, typeof trackOptions>();
    for (const opt of trackOptions) {
      const existing = groups.get(opt.group) ?? [];
      existing.push(opt);
      groups.set(opt.group, existing);
    }
    return Array.from(groups.entries());
  }, [trackOptions]);

  function handleTrackChange(nextTrack: TrackId) {
    onTrackChange(nextTrack);
    setSubmittedState(null);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const trimmedName = studentName.trim();
    const digitsOnly = guardianPhone.replace(/\D/g, "");

    if (trimmedName.length < 2) {
      setError("Please enter the student's full name.");
      return;
    }
    if (digitsOnly.length < 10) {
      setError("Please enter a valid 10-digit guardian or student phone number.");
      return;
    }

    const matchedOption =
      trackOptions.find((o) => o.id === batchId) ?? trackOptions[0];
    const matchedTrack = COURSE_TRACKS.find((t) => t.id === track)!;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      setSubmittedState({
        key: formResetKey,
        inquiry: {
          refCode: `SIE-2026-${randomNum}`,
          studentName: trimmedName,
          guardianPhone: guardianPhone.trim(),
          trackLabel: matchedTrack.label,
          batchLabel: matchedOption?.label ?? "Selected Batch",
          currentSchool: currentSchool.trim() || "Not specified",
          message: message.trim(),
        },
      });
    }, 500);
  }

  function handleResetForm() {
    setSubmittedState(null);
    setStudentName("");
    setGuardianPhone("");
    setCurrentSchool("");
    setMessage("");
    setError(null);
  }

  const whatsappPrefillUrl = submitted
    ? `https://wa.me/917384536117?text=${encodeURIComponent(
        `Hello Siddhartha Sir, I just submitted an offline admission inquiry (${submitted.refCode}).\nStudent: ${submitted.studentName}\nBatch: ${submitted.batchLabel} (${submitted.trackLabel})\nSchool: ${submitted.currentSchool}\nPhone: ${submitted.guardianPhone}`,
      )}`
    : INSTITUTE.contact.whatsappUrl;

  return (
    <section
      id="admissions"
      className="bg-white py-14 sm:py-18 lg:py-22 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-11 items-start">
          {/* LEFT COLUMN (5 cols): Offline Guide + Campus Contact Card */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-7">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
                <span className="h-[2px] w-5 rounded-full bg-gold" />
                <span>Offline Admissions · 2026–27</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[2.45rem] font-semibold leading-[1.12] text-slate-950">
                Reserve Your Seat{" "}
                <span className="italic text-primary">in Person</span>
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">
                All batches run strictly offline at Subhash Pally, Falakata—no
                online fee required to book your counseling visit.
              </p>
            </div>

            {/* Clean 3-Step Visual Enrollment Timeline */}
            <ol className="space-y-3">
              {INSTITUTE.enrollmentSteps.map((item) => (
                <li
                  key={item.step}
                  className="flex items-start gap-3.5 rounded-xl border border-slate-200/90 bg-surface-subtle/75 p-4"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary font-mono text-xs font-bold text-gold tabular-nums">
                    {item.step}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-sans text-sm sm:text-[15px] font-bold text-slate-950 leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-[13px] leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Crisp Campus Quick Contact Card */}
            <div className="rounded-xl border border-slate-200 bg-surface-subtle p-5 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/90">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-deep">
                    Subhash Pally Campus Desk
                  </p>
                  <p className="mt-0.5 font-heading text-lg font-semibold text-slate-950">
                    {INSTITUTE.brandTitle}
                  </p>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1 rounded-md bg-white border border-slate-200 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-primary">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold-deep" />
                  Udyam Reg.
                </span>
              </div>

              <div className="space-y-2.5 text-xs sm:text-[13px] text-slate-600">
                <p className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>{INSTITUTE.contact.fullAddress}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-primary shrink-0" />
                  <a
                    href={`tel:${INSTITUTE.contact.phoneRaw}`}
                    className="font-bold text-slate-900 hover:text-primary tabular-nums"
                  >
                    {INSTITUTE.contact.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-primary shrink-0" />
                  <a
                    href={`mailto:${INSTITUTE.contact.email}`}
                    className="break-all hover:text-primary"
                  >
                    {INSTITUTE.contact.email}
                  </a>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>
                    {INSTITUTE.contact.visitingHours[0].days}:{" "}
                    {INSTITUTE.contact.visitingHours[0].hours}
                  </span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  href={`tel:${INSTITUTE.contact.phoneRaw}`}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-semibold text-white hover:bg-navy-deep transition-colors whitespace-nowrap"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call Campus</span>
                </a>
                <a
                  href={INSTITUTE.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-primary" />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (7 cols): Elevated Interactive Admission Inquiry Form */}
          <div className="lg:col-span-7">
            <div
              className={cn(
                "overflow-hidden rounded-2xl border bg-white shadow-editorial transition-all duration-300",
                syncedLabel
                  ? "border-primary ring-2 ring-primary/15"
                  : "border-slate-200",
              )}
            >
              {/* Navy Architectural Form Header Bar */}
              <div className="bg-primary px-5 sm:px-7 py-4 sm:py-5 text-white flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-heading text-xl sm:text-2xl font-semibold text-white leading-tight">
                    Offline Admission &amp; Demo Inquiry
                  </h3>
                  <p className="mt-0.5 text-xs text-white/80">
                    Select exact class, Class 5 medium, Class 11 semester, or
                    Spoken level
                  </p>
                </div>
                <span className="hidden sm:inline-block rounded-md bg-white/10 border border-white/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-gold">
                  {INSTITUTE.udyamNumber}
                </span>
              </div>

              <div className="p-5 sm:p-7">
                {submitted ? (
                  <div className="space-y-6 py-2 animate-panel-enter">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-mist text-primary">
                        <CheckCircle2 className="h-6 w-6" />
                      </span>
                      <div className="space-y-1 min-w-0">
                        <p className="text-xs font-mono font-bold text-gold-deep tabular-nums">
                          Reference ID: {submitted.refCode}
                        </p>
                        <h4 className="font-heading text-2xl font-semibold text-slate-950">
                          Seat Inquiry Recorded
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          Thank you,{" "}
                          <span className="font-bold text-slate-950">
                            {submitted.studentName}
                          </span>
                          . Your offline batch request is ready for Siddhartha
                          Sir&apos;s campus desk.
                        </p>
                      </div>
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-surface-subtle p-4 sm:p-5 text-sm">
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Programme Track
                        </dt>
                        <dd className="mt-0.5 font-bold text-slate-950">
                          {submitted.trackLabel}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Exact Batch / Level
                        </dt>
                        <dd className="mt-0.5 font-bold text-primary">
                          {submitted.batchLabel}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Guardian Phone
                        </dt>
                        <dd className="mt-0.5 font-bold text-slate-950 tabular-nums">
                          {submitted.guardianPhone}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Current School
                        </dt>
                        <dd className="mt-0.5 font-bold text-slate-950">
                          {submitted.currentSchool}
                        </dd>
                      </div>
                    </dl>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={whatsappPrefillUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(15,43,91,0.5)] hover:bg-navy-deep transition-all"
                      >
                        <MessageSquare className="h-4 w-4 text-gold" />
                        <span>Send Summary on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 hover:border-primary hover:text-primary transition-colors cursor-pointer"
                      >
                        Submit Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                  >
                    {/* Synced Pre-Selection Confirmation Banner */}
                    {syncedLabel && (
                      <div className="flex items-center gap-2.5 rounded-lg border border-gold/55 bg-gold-soft/75 px-3.5 py-2.5 text-xs sm:text-[13px] text-slate-900 font-medium animate-panel-enter">
                        <Sparkles className="h-4 w-4 text-gold-deep shrink-0" />
                        <span>
                          Pre-selected from Courses:{" "}
                          <strong className="text-primary">{syncedLabel}</strong>
                        </span>
                      </div>
                    )}

                    {/* Step 1: Track Category Selector */}
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-800">
                        1. Choose Programme Category
                      </label>
                      <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                        {COURSE_TRACKS.map((t) => {
                          const active = track === t.id;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => handleTrackChange(t.id)}
                              className={cn(
                                "min-h-[42px] rounded-lg border px-2 sm:px-3 py-2 text-[11.5px] sm:text-xs font-bold transition-all cursor-pointer text-center min-w-0",
                                active
                                  ? "border-primary bg-primary text-white shadow-xs"
                                  : "border-slate-200 bg-surface-subtle text-slate-700 hover:border-primary/40 hover:bg-white hover:text-primary",
                              )}
                            >
                              <span className="hidden sm:inline">
                                {t.shortLabel}
                              </span>
                              <span className="sm:hidden truncate block">
                                {MOBILE_TRACK_LABELS[t.id]}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 2: Exact Batch / Class 5 Medium / Class 11 Semester Select */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="admission-batch-select"
                        className="block text-xs font-bold text-slate-800"
                      >
                        2. Exact Batch / Medium / Semester
                      </label>
                      <select
                        id="admission-batch-select"
                        value={batchId}
                        onChange={(e) => onBatchChange(e.target.value)}
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-semibold text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 transition-all"
                      >
                        {groupedOptions.map(([groupName, items]) => (
                          <optgroup key={groupName} label={groupName}>
                            {items.map((opt) => (
                              <option key={opt.id} value={opt.id}>
                                {opt.label}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>

                    {/* Step 3: Student & Guardian Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="admission-student-name"
                          className="block text-xs font-bold text-slate-800"
                        >
                          Student Full Name{" "}
                          <span className="text-burgundy">*</span>
                        </label>
                        <input
                          id="admission-student-name"
                          type="text"
                          required
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          placeholder="e.g., Aarav Roy"
                          className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="admission-phone"
                          className="block text-xs font-bold text-slate-800"
                        >
                          Guardian / WhatsApp Phone{" "}
                          <span className="text-burgundy">*</span>
                        </label>
                        <input
                          id="admission-phone"
                          type="tel"
                          required
                          value={guardianPhone}
                          onChange={(e) => setGuardianPhone(e.target.value)}
                          placeholder="e.g., +91 98320 XXXXX"
                          className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="admission-school"
                        className="block text-xs font-bold text-slate-800"
                      >
                        Current School &amp; Medium{" "}
                        <span className="font-normal text-slate-400">
                          (Optional)
                        </span>
                      </label>
                      <input
                        id="admission-school"
                        type="text"
                        value={currentSchool}
                        onChange={(e) => setCurrentSchool(e.target.value)}
                        placeholder="e.g., Falakata High School (Bengali Medium) or CBSE English Medium"
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="admission-message"
                        className="block text-xs font-bold text-slate-800"
                      >
                        Preferred Timing or Note{" "}
                        <span className="font-normal text-slate-400">
                          (Optional)
                        </span>
                      </label>
                      <textarea
                        id="admission-message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share preferred morning/afternoon timing or any academic question..."
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 transition-all resize-y"
                      />
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="rounded-lg border border-destructive/25 bg-destructive/5 px-4 py-2.5 text-xs font-semibold text-destructive"
                      >
                        {error}
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5 pt-2 border-t border-slate-100">
                      <p className="text-xs text-slate-500">
                        No online payment. Final admission takes place in person
                        at Subhash Pally, Falakata.
                      </p>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-primary px-7 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(15,43,91,0.55)] hover:bg-navy-deep transition-all disabled:opacity-65 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Send className="h-4 w-4 text-gold" />
                        <span>
                          {submitting
                            ? "Recording Inquiry..."
                            : "Request Seat / Demo"}
                        </span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
