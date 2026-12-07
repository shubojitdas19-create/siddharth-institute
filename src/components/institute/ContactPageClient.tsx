"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { INSTITUTE } from "@/data/institute";

const CONTACT_TOPICS = [
  "General Admission Counseling",
  "Batch Timings & Offline Schedule",
  "Class 5 Medium / Class 11 Semesters",
  "5-Level Spoken English Ladder",
  "Special Mathematics & Science Batches",
  "Parent-Teacher Meeting Request",
];

interface ContactSubmission {
  refId: string;
  name: string;
  phone: string;
  email: string;
  topic: string;
  message: string;
  whatsappHref: string;
}

export function ContactPageClient() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(CONTACT_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submission, setSubmission] = useState<ContactSubmission | null>(null);
  const [addressCopied, setAddressCopied] = useState(false);

  function handleCopyAddress() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(INSTITUTE.contact.fullAddress).catch(() => {});
    }
    setAddressCopied(true);
    window.setTimeout(() => setAddressCopied(false), 2000);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, "");
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (digits.length < 10) {
      setError("Please enter a valid 10-digit mobile or WhatsApp number.");
      return;
    }
    if (
      trimmedEmail.length > 0 &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
    ) {
      setError("Please enter a valid email address or leave it blank.");
      return;
    }
    if (trimmedMessage.length < 10) {
      setError("Please write a brief message (at least 10 characters).");
      return;
    }

    setSubmitting(true);
    let code = `CNT-FLK-${String(Math.floor(1000 + Math.random() * 9000))}`;

    try {
      const res = await fetch("/api/admission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_name: trimmedName,
          phone: phone.trim(),
          email: trimmedEmail || null,
          interested_course: topic,
          notes: `Contact Form | ${trimmedMessage}`,
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.enquiryId) {
        code = `ENQ-${data.enquiryId}`;
      }
    } catch {
      // Graceful fallback to local reference + WhatsApp confirmation
    }

    const waText = encodeURIComponent(
      `Hello Siddhartha Sir, my name is ${trimmedName} (${phone.trim()}). Topic: ${topic}. Message: ${trimmedMessage} [Ref: ${code}]`,
    );
    setSubmission({
      refId: code,
      name: trimmedName,
      phone: phone.trim(),
      email: trimmedEmail,
      topic,
      message: trimmedMessage,
      whatsappHref: `https://wa.me/917384536117?text=${waText}`,
    });
    setSubmitting(false);
  }

  function handleReset() {
    setSubmission(null);
    setName("");
    setPhone("");
    setEmail("");
    setTopic(CONTACT_TOPICS[0]);
    setMessage("");
    setError(null);
  }

  return (
    <div className="bg-white">
      {/* 1. EDITORIAL HEADER & DIRECT CHANNELS */}
      <section className="bg-white border-b border-slate-200 section-padding-compact overflow-x-clip">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-slate-500"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-primary font-semibold">Contact Us</span>
          </nav>

          <div className="max-w-3xl space-y-3.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-deep">
              <span className="h-[2px] w-5 rounded-full bg-gold" />
              <span>Subhash Pally (1st Lane), Falakata · Alipurduar</span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[3.05rem] font-semibold leading-[1.09] text-slate-950">
              Visit Our Falakata Campus or{" "}
              <span className="italic text-primary">Connect Directly</span>
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Reach Centre Head{" "}
              <strong className="text-slate-900">Siddhartha Bhuimali</strong> by
              phone, WhatsApp, email, or visit our Ward No. 10 classroom in
              person for offline batch counseling and seat reservations.
            </p>
          </div>

          {/* 4 Direct Communication Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <a
              href={`tel:${INSTITUTE.contact.phoneRaw}`}
              className="card-scholarly group rounded-xl border border-slate-200 bg-surface-subtle/70 hover:bg-white p-4 flex items-start gap-3.5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-gold">
                <Phone className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Call Directly
                </p>
                <p className="mt-0.5 text-sm font-bold text-slate-950 group-hover:text-primary transition-colors">
                  {INSTITUTE.contact.phoneDisplay}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Mon – Sat · Campus Hours
                </p>
              </div>
            </a>

            <a
              href={INSTITUTE.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card-scholarly group rounded-xl border border-slate-200 bg-surface-subtle/70 hover:bg-white p-4 flex items-start gap-3.5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-700 text-white">
                <WhatsAppIcon variant="mono" className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  WhatsApp Desk
                </p>
                <p className="mt-0.5 text-sm font-bold text-slate-950 group-hover:text-emerald-800 transition-colors">
                  Chat on WhatsApp
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Quick batch &amp; timing query
                </p>
              </div>
            </a>

            <a
              href={`mailto:${INSTITUTE.contact.email}`}
              className="card-scholarly group rounded-xl border border-slate-200 bg-surface-subtle/70 hover:bg-white p-4 flex items-start gap-3.5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold-soft text-gold-deep">
                <Mail className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Email Faculty
                </p>
                <p className="mt-0.5 text-xs sm:text-[13px] font-bold text-slate-950 group-hover:text-primary transition-colors break-all">
                  {INSTITUTE.contact.email}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Official institute inbox
                </p>
              </div>
            </a>

            <a
              href={INSTITUTE.contact.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card-scholarly group rounded-xl border border-slate-200 bg-surface-subtle/70 hover:bg-white p-4 flex items-start gap-3.5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-mist text-primary">
                <svg
                  className="h-4.5 w-4.5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.29-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26v2.34H7.35v3.2h2.8V21h3.35z" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Community Updates
                </p>
                <p className="mt-0.5 text-sm font-bold text-slate-950 group-hover:text-primary transition-colors">
                  Official Facebook Page
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Awards, events &amp; notices
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 2. CAMPUS DESK DOSSIER + VALIDATED CONTACT FORM */}
      <section className="bg-surface-subtle border-b border-slate-200 section-padding overflow-x-clip">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* LEFT COLUMN (5 cols): Campus Address, Hours & Trust */}
            <div className="lg:col-span-5 space-y-4">
              {/* Official Address Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-gold mt-0.5">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div className="space-y-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-deep">
                      Official Classroom Campus
                    </p>
                    <h2 className="font-heading text-xl font-semibold text-slate-950">
                      {INSTITUTE.brandTitle}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-0.5">
                      {INSTITUTE.contact.addressLine1}
                      <br />
                      {INSTITUTE.contact.addressLine2}
                      <br />
                      {INSTITUTE.contact.stateAndPin}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-primary hover:border-primary hover:bg-surface-mist/40 transition-colors"
                  >
                    {addressCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                  <a
                    href={INSTITUTE.contact.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-semibold text-white hover:bg-navy-deep transition-colors"
                  >
                    <Navigation className="h-3.5 w-3.5 text-gold" />
                    <span>Directions</span>
                  </a>
                </div>
              </div>

              {/* Visiting & Counseling Hours */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <Clock className="h-4 w-4 text-gold-deep" />
                  <span>Campus Visiting &amp; Counseling Hours</span>
                </div>
                <div className="space-y-2.5">
                  {INSTITUTE.contact.visitingHours.map((slot) => (
                    <div
                      key={slot.days}
                      className="rounded-xl bg-surface-subtle/80 border border-slate-200/80 px-4 py-3"
                    >
                      <p className="text-xs font-bold text-slate-950">
                        {slot.days}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">
                        {slot.hours}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Registry & Batch Shortcut */}
              <div className="rounded-2xl border border-primary/15 bg-primary text-white p-5 sm:p-6 space-y-3.5">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-gold">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Govt. Udyam MSME Registered</span>
                </div>
                <p className="font-mono text-xs font-bold text-white">
                  {INSTITUTE.udyamNumber} · {INSTITUTE.teachingMode}
                </p>
                <p className="text-xs text-white/80 leading-relaxed">
                  Want to reserve a specific seat for Classes 1–12, separate
                  Class 5 Medium, Class 11 Semester 1–4, Spoken English, or
                  Special Math &amp; Science?
                </p>
                <Link
                  href="/#admissions"
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-gold px-4 text-xs font-bold text-slate-950 hover:bg-gold/90 transition-colors"
                >
                  <span>Open Batch Seat Reservation Form</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* RIGHT COLUMN (7 cols): Validated Contact Message Form */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-editorial">
                <div className="bg-primary px-5 sm:px-7 py-5 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                    Direct Message Desk
                  </p>
                  <h2 className="mt-1 font-heading text-xl sm:text-2xl font-semibold text-white">
                    Write to Siddhartha Sir
                  </h2>
                  <p className="mt-1 text-xs text-white/80">
                    Questions about syllabus, batch timings, medium placement,
                    or parent appointments—we respond promptly.
                  </p>
                </div>

                {submission ? (
                  <div className="p-6 sm:p-8 space-y-5 animate-gentle-rise">
                    <div className="flex items-start gap-3.5 rounded-xl border border-emerald-200 bg-emerald-50/75 p-4">
                      <CheckCircle2 className="h-6 w-6 text-emerald-700 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-emerald-950">
                          Message Received — Reference {submission.refId}
                        </p>
                        <p className="text-xs text-emerald-900/90 leading-relaxed">
                          Thank you, <strong>{submission.name}</strong>. Your
                          inquiry summary is ready below. For an immediate
                          reply, tap the WhatsApp button to send your reference
                          directly to Siddhartha Sir.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-surface-subtle/70 divide-y divide-slate-200/80 text-xs">
                      <div className="px-4 py-3 flex justify-between gap-4">
                        <span className="text-slate-500 font-medium">
                          Reference ID
                        </span>
                        <span className="font-mono font-bold text-primary">
                          {submission.refId}
                        </span>
                      </div>
                      <div className="px-4 py-3 flex justify-between gap-4">
                        <span className="text-slate-500 font-medium">
                          Phone / WhatsApp
                        </span>
                        <span className="font-semibold text-slate-900">
                          {submission.phone}
                        </span>
                      </div>
                      <div className="px-4 py-3 flex justify-between gap-4">
                        <span className="text-slate-500 font-medium">
                          Inquiry Topic
                        </span>
                        <span className="font-semibold text-slate-900 text-right">
                          {submission.topic}
                        </span>
                      </div>
                      <div className="px-4 py-3 space-y-1">
                        <span className="text-slate-500 font-medium block">
                          Your Message
                        </span>
                        <p className="text-slate-800 leading-relaxed">
                          {submission.message}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <a
                        href={submission.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors"
                      >
                        <WhatsAppIcon variant="mono" className="h-4 w-4" />
                        <span>Send via WhatsApp Now</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-primary hover:border-primary hover:bg-surface-mist/40 transition-colors"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="p-5 sm:p-7 space-y-4"
                  >
                    {error && (
                      <div
                        role="alert"
                        className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800"
                      >
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-bold text-slate-800"
                        >
                          Parent or Student Name{" "}
                          <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Subrata Roy"
                          className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-bold text-slate-800"
                        >
                          Mobile / WhatsApp Number{" "}
                          <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="10-digit mobile number"
                          className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-bold text-slate-800"
                        >
                          Email Address{" "}
                          <span className="font-normal text-slate-500">
                            (Optional)
                          </span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-topic"
                          className="block text-xs font-bold text-slate-800"
                        >
                          Subject / Inquiry Topic
                        </label>
                        <select
                          id="contact-topic"
                          value={topic}
                          onChange={(e) => setTopic(e.target.value)}
                          className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-950 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                        >
                          {CONTACT_TOPICS.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-bold text-slate-800"
                      >
                        Your Message <span className="text-rose-600">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share student's current class, medium (English or Bengali), or your preferred time to visit Subhash Pally..."
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-950 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 resize-y"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(15,43,91,0.5)] hover:bg-navy-deep disabled:opacity-70 transition-all"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin text-gold" />
                          <span>Preparing Inquiry Receipt...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 text-gold" />
                          <span>Submit Contact Inquiry</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EMBEDDED FALAKATA CAMPUS MAP */}
      <section className="bg-white section-padding overflow-x-clip">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
                <span className="h-[2px] w-5 rounded-full bg-gold" />
                <span>Locate Us in Falakata</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-slate-950">
                Subhash Pally{" "}
                <span className="italic text-primary">Campus Map</span>
              </h2>
            </div>

            <a
              href={INSTITUTE.contact.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-primary hover:border-primary hover:bg-surface-mist/40 transition-colors self-start sm:self-auto"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Open in Google Maps</span>
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-surface-subtle shadow-editorial">
            <div className="px-4 sm:px-5 py-3 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-800 inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-gold-deep shrink-0" />
                <span>{INSTITUTE.contact.fullAddress}</span>
              </span>
              <span className="font-mono text-[11px] font-semibold text-primary">
                PIN: 735211
              </span>
            </div>
            <iframe
              title="Siddhartha Institute for English — Subhash Pally, Falakata Campus Map"
              src={INSTITUTE.contact.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] sm:h-[420px] w-full border-0"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
