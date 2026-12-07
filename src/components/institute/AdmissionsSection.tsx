"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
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

const SESSION_LABEL = "2027–28";

const TRACK_LABELS: Record<TrackId, string> = {
  academic: "Academic",
  spoken: "Spoken English",
  special: "Math & Science",
};

const FIELD_CLASS =
  "h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base text-slate-900 transition-colors placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 sm:text-sm";
const LABEL_CLASS = "mb-1.5 block text-[13px] font-semibold text-slate-800";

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

  async function handleSubmit(e: FormEvent) {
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
    const selectedBatchLabel = matchedOption?.label ?? "Selected Batch";
    const schoolValue = currentSchool.trim() || "Not specified";
    const notesParts = [
      `Track: ${matchedTrack.label}`,
      `School: ${schoolValue}`,
      message.trim() ? `Message: ${message.trim()}` : "",
    ].filter(Boolean);

    setSubmitting(true);
    let refCode = `SIE-2728-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      const res = await fetch("/api/admission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_name: trimmedName,
          phone: guardianPhone.trim(),
          interested_course: selectedBatchLabel,
          notes: notesParts.join(" | "),
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.enquiryId) {
        refCode = `ENQ-${data.enquiryId}`;
      }
    } catch {
      // Graceful fallback to local reference + WhatsApp confirmation
    }

    setSubmitting(false);
    setSubmittedState({
      key: formResetKey,
      inquiry: {
        refCode,
        studentName: trimmedName,
        guardianPhone: guardianPhone.trim(),
        trackLabel: matchedTrack.label,
        batchLabel: selectedBatchLabel,
        currentSchool: schoolValue,
        message: message.trim(),
      },
    });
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

  const visiting = INSTITUTE.contact.visitingHours[0];

  return (
    <section
      id="admissions"
      className="overflow-x-clip bg-white py-8 sm:py-10 lg:py-12"
    >
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Highlighted session banner */}
        <div className="relative overflow-hidden rounded-2xl bg-primary px-4 py-5 text-white shadow-editorial sm:px-7 sm:py-6 lg:flex lg:items-center lg:justify-between lg:gap-8">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-gold">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
              </span>
              {SESSION_LABEL} Academic Session
            </span>
            <h2 className="mt-3 font-heading text-[1.65rem] font-semibold leading-[1.1] text-balance text-white sm:text-3xl lg:text-4xl">
              Admissions Are{" "}
              <span className="italic text-gold">Now Open</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/80">
              Offline batches at Subhash Pally, Falakata. Book a counselling
              visit below&mdash;no online fee required.
            </p>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:max-w-sm lg:mt-0 lg:flex lg:max-w-none lg:shrink-0">
            <a
              href={`tel:${INSTITUTE.contact.phoneRaw}`}
              className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-white px-3 text-sm font-semibold text-primary transition-colors hover:bg-gold-soft sm:px-4"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call Now</span>
            </a>
            <a
              href={INSTITUTE.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/30 px-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:px-4"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Form (first on mobile) */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div
              className={cn(
                "overflow-hidden rounded-2xl border bg-white shadow-editorial transition-all duration-300",
                syncedLabel
                  ? "border-primary ring-2 ring-primary/15"
                  : "border-slate-200",
              )}
            >
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-surface-subtle px-4 py-3.5 sm:px-6">
                <h3 className="font-heading text-lg font-semibold leading-tight text-slate-950 sm:text-xl">
                  Request a Seat or Demo
                </h3>
                <span className="shrink-0 rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-primary">
                  {SESSION_LABEL}
                </span>
              </div>

              <div className="p-4 sm:p-6">
                {submitted ? (
                  <div className="animate-panel-enter space-y-5">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-mist text-primary">
                        <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 space-y-1">
                        <p className="font-mono text-xs font-bold tabular-nums text-gold-deep">
                          Reference ID: {submitted.refCode}
                        </p>
                        <h4 className="font-heading text-xl font-semibold text-slate-950 sm:text-2xl">
                          Seat Inquiry Recorded
                        </h4>
                        <p className="text-sm leading-relaxed text-slate-600">
                          Thank you,{" "}
                          <span className="font-bold text-slate-950">
                            {submitted.studentName}
                          </span>
                          . Your request is ready for Siddhartha Sir&apos;s
                          campus desk.
                        </p>
                      </div>
                    </div>

                    <dl className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-surface-subtle p-4 text-sm sm:grid-cols-2">
                      {[
                        ["Programme", submitted.trackLabel],
                        ["Batch / Level", submitted.batchLabel],
                        ["Guardian Phone", submitted.guardianPhone],
                        ["Current School", submitted.currentSchool],
                      ].map(([term, value]) => (
                        <div key={term} className="min-w-0">
                          <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                            {term}
                          </dt>
                          <dd className="mt-0.5 break-words font-bold text-slate-950">
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <a
                        href={whatsappPrefillUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>Send Summary on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="inline-flex h-11 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:border-primary hover:text-primary"
                      >
                        Submit Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    {syncedLabel && (
                      <div className="animate-panel-enter flex items-center gap-2.5 rounded-lg border border-gold/55 bg-gold-soft/75 px-3.5 py-2.5 text-[13px] font-medium text-slate-900">
                        <Sparkles className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                        <span>
                          Pre-selected from Courses:{" "}
                          <strong className="text-primary">{syncedLabel}</strong>
                        </span>
                      </div>
                    )}

                    <fieldset>
                      <legend className={LABEL_CLASS}>Programme</legend>
                      <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                        {COURSE_TRACKS.map((t) => {
                          const active = track === t.id;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() => handleTrackChange(t.id)}
                              className={cn(
                                "flex min-h-11 min-w-0 cursor-pointer items-center justify-center rounded-lg border px-1.5 py-2 text-center text-xs font-semibold leading-tight transition-colors sm:px-3",
                                active
                                  ? "border-primary bg-primary text-white"
                                  : "border-slate-200 bg-surface-subtle text-slate-700 hover:border-primary/40 hover:bg-white hover:text-primary",
                              )}
                            >
                              {TRACK_LABELS[t.id]}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div>
                      <label htmlFor="admission-batch-select" className={LABEL_CLASS}>
                        Class / Batch
                      </label>
                      <select
                        id="admission-batch-select"
                        value={batchId}
                        onChange={(e) => onBatchChange(e.target.value)}
                        className={cn(FIELD_CLASS, "font-medium")}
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

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="admission-student-name" className={LABEL_CLASS}>
                          Student name <span className="text-burgundy">*</span>
                        </label>
                        <input
                          id="admission-student-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          placeholder="e.g., Aarav Roy"
                          className={FIELD_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="admission-phone" className={LABEL_CLASS}>
                          Guardian phone <span className="text-burgundy">*</span>
                        </label>
                        <input
                          id="admission-phone"
                          type="tel"
                          inputMode="tel"
                          required
                          autoComplete="tel"
                          value={guardianPhone}
                          onChange={(e) => setGuardianPhone(e.target.value)}
                          placeholder="10-digit mobile number"
                          className={FIELD_CLASS}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="admission-school" className={LABEL_CLASS}>
                          School &amp; medium{" "}
                          <span className="font-normal text-slate-500">(optional)</span>
                        </label>
                        <input
                          id="admission-school"
                          type="text"
                          value={currentSchool}
                          onChange={(e) => setCurrentSchool(e.target.value)}
                          placeholder="e.g., Falakata High School"
                          className={FIELD_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor="admission-message" className={LABEL_CLASS}>
                          Preferred timing{" "}
                          <span className="font-normal text-slate-500">(optional)</span>
                        </label>
                        <input
                          id="admission-message"
                          type="text"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="e.g., Morning batch"
                          className={FIELD_CLASS}
                        />
                      </div>
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="rounded-lg border border-destructive/25 bg-destructive/5 px-4 py-2.5 text-xs font-semibold text-destructive"
                      >
                        {error}
                      </div>
                    )}

                    <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs leading-relaxed text-slate-500">
                        No online payment. Final admission is completed in person
                        at the campus.
                      </p>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex h-12 w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-7 text-sm font-semibold text-white transition-colors hover:bg-navy-deep disabled:opacity-65 sm:w-auto"
                      >
                        <Send className="h-4 w-4 text-gold" aria-hidden="true" />
                        <span>{submitting ? "Recording..." : "Request Seat / Demo"}</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Process + campus details */}
          <aside className="order-2 rounded-2xl border border-slate-200 bg-surface-subtle p-4 sm:p-5 lg:order-1 lg:col-span-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
              How enrollment works
            </h3>
            <ol className="mt-3 space-y-3">
              {INSTITUTE.enrollmentSteps.map((item, idx) => (
                <li
                  key={item.step}
                  className={cn(
                    "relative flex items-start gap-3",
                    idx < INSTITUTE.enrollmentSteps.length - 1 &&
                      "before:absolute before:bottom-[-0.75rem] before:left-[0.9rem] before:top-8 before:w-px before:bg-slate-300",
                  )}
                >
                  <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-[11px] font-bold tabular-nums text-gold">
                    {item.step}
                  </span>
                  <div className="min-w-0 pt-0.5">
                    <h4 className="text-sm font-bold leading-snug text-slate-950">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 hidden text-[13px] leading-relaxed text-slate-600 sm:block">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-4 space-y-2.5 border-t border-slate-200 pt-4 text-[13px] text-slate-600">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{INSTITUTE.contact.fullAddress}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <a
                  href={`tel:${INSTITUTE.contact.phoneRaw}`}
                  className="font-bold tabular-nums text-slate-900 hover:text-primary"
                >
                  {INSTITUTE.contact.phoneDisplay}
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  {visiting.days}: {visiting.hours}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <a
                  href={`mailto:${INSTITUTE.contact.email}`}
                  className="break-all hover:text-primary"
                >
                  {INSTITUTE.contact.email}
                </a>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
