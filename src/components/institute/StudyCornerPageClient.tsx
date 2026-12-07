"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Lightbulb,
  MessageSquarePlus,
  Mic,
  Pause,
  Play,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  User,
  XCircle,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  BLOG_CATEGORIES,
  INITIAL_STUDENT_DOUBTS,
  STUDY_BLOG_POSTS,
  type BlogCategoryId,
  type StudyBlogPost,
  type StudentDoubt,
} from "@/data/studyCorner";
import { DIRECTOR_PROFILE, INSTITUTE } from "@/data/institute";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { MotionReveal } from "./MotionReveal";

const DOUBTS_STORAGE_KEY = "siddhartha_study_corner_doubts_v1";

export function StudyCornerPageClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<BlogCategoryId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activePost, setActivePost] = useState<StudyBlogPost | null>(null);
  const [revealedAnswerIds, setRevealedAnswerIds] = useState<string[]>([]);

  // 60-Second Spoken Practice Timer
  const [timerSeconds, setTimerSeconds] = useState(60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Student Doubts & Principal Replies
  const [doubts, setDoubts] = useState<StudentDoubt[]>(INITIAL_STUDENT_DOUBTS);
  const [showDoubtForm, setShowDoubtForm] = useState(true);
  const [studentName, setStudentName] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [doubtTopic, setDoubtTopic] = useState("Grammar Tricks");
  const [doubtQuestion, setDoubtQuestion] = useState("");
  const [doubtError, setDoubtError] = useState<string | null>(null);
  const [doubtSuccess, setDoubtSuccess] = useState(false);

  // Inline Principal Reply state
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState("");

  useEffect(() => {
    let cancelled = false;
    try {
      const saved = window.localStorage.getItem(DOUBTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as StudentDoubt[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          queueMicrotask(() => {
            if (!cancelled) {
              setDoubts(parsed);
            }
          });
        }
      }
    } catch {
      // ignore localStorage read errors
    }
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STUDY_BLOG_POSTS.filter((post) => {
      const matchesCat =
        selectedCategory === "all" || post.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.trickFormula.toLowerCase().includes(q) ||
        post.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  function toggleRevealAnswer(id: string) {
    setRevealedAnswerIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function handleToggleTimer() {
    if (timerSeconds === 0) {
      setTimerSeconds(60);
      setTimerRunning(true);
      return;
    }
    setTimerRunning((r) => !r);
  }

  function handleResetTimer() {
    setTimerRunning(false);
    setTimerSeconds(60);
  }

  function saveDoubts(next: StudentDoubt[]) {
    setDoubts(next);
    try {
      window.localStorage.setItem(DOUBTS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore localStorage write errors
    }
  }

  function handlePostDoubt(e: FormEvent) {
    e.preventDefault();
    setDoubtError(null);
    setDoubtSuccess(false);

    if (!studentName.trim()) {
      setDoubtError("Please enter your name.");
      return;
    }
    if (!studentClass.trim()) {
      setDoubtError("Please enter your class or Spoken batch.");
      return;
    }
    if (doubtQuestion.trim().length < 10) {
      setDoubtError(
        "Please write your question clearly (at least 10 characters).",
      );
      return;
    }

    const newDoubt: StudentDoubt = {
      id: `doubt-${Date.now()}`,
      studentName: studentName.trim(),
      studentClass: studentClass.trim(),
      topic: doubtTopic,
      question: doubtQuestion.trim(),
      askedAt: "Just now",
    };

    saveDoubts([newDoubt, ...doubts]);
    setStudentName("");
    setStudentClass("");
    setDoubtQuestion("");
    setDoubtSuccess(true);
  }

  function handleSavePrincipalReply(doubtId: string) {
    const trimmed = replyDraft.trim();
    if (!trimmed) return;
    const next = doubts.map((d) =>
      d.id === doubtId
        ? { ...d, principalReply: trimmed, repliedAt: "Just now" }
        : d,
    );
    saveDoubts(next);
    setReplyingToId(null);
    setReplyDraft("");
  }

  const timerProgressPct = Math.round(((60 - timerSeconds) / 60) * 100);

  return (
    <div className="bg-white">
      {/* 1. CLEAN EDITORIAL BLOG HEADER */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-surface-subtle/70 to-white py-5 sm:py-7">
        <div className="site-container space-y-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-slate-500"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span className="text-slate-300">/</span>
            <span className="font-semibold text-primary">Study Corner</span>
          </nav>

          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="space-y-1.5 sm:space-y-2">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-deep sm:text-xs">
                <span className="h-[2px] w-4 rounded-full bg-gold" />
                <span>Principal&apos;s Study Blog</span>
              </div>
              <h1 className="font-heading text-[1.75rem] font-semibold leading-[1.12] text-slate-950 sm:text-4xl lg:text-[2.65rem]">
                Grammar Tricks &amp;{" "}
                <span className="italic text-primary">Student Doubts</span>
              </h1>
              <p className="max-w-xl text-[13px] leading-relaxed text-slate-600 sm:text-sm">
                Easy grammar formulas, exam writing craft, and daily speaking
                tips by <strong className="text-slate-900">Siddhartha Bhuimali</strong>.
              </p>
            </div>

            <a
              href="#doubts"
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-navy-deep sm:w-auto"
            >
              <MessageSquarePlus
                className="h-4 w-4 text-gold"
                aria-hidden="true"
              />
              <span>Ask a Doubt to Principal</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Search + Single-Row Scrollable Category Pills on Mobile */}
          <div className="flex flex-col gap-3 pt-1 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:order-2 lg:w-72">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search grammar tricks, letters..."
                aria-label="Search study blog articles"
                className="h-10 w-full rounded-lg border border-slate-200 bg-white pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div
              role="tablist"
              aria-label="Filter study blog categories"
              className="flex items-center gap-2 overflow-x-auto pb-1 lg:order-1 lg:flex-wrap lg:overflow-visible lg:pb-0"
            >
              {BLOG_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={cn(
                      "shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                      active
                        ? "border-primary bg-primary text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:border-primary/40 hover:text-primary",
                    )}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL BLOG FEED + SIDEBAR */}
      <section className="border-b border-slate-200 bg-surface-subtle/60 py-6 sm:py-9">
        <div className="site-container">
          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
            {/* Blog Articles Grid */}
            <div className="lg:col-span-8">
              {filteredPosts.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
                  <p className="font-heading text-lg font-semibold text-slate-900">
                    No matching study articles found
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Try clearing your search or selecting &ldquo;All Articles&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("all");
                      setSearchQuery("");
                    }}
                    className="mt-4 inline-flex h-9 cursor-pointer items-center rounded-lg bg-primary px-4 text-xs font-semibold text-white hover:bg-navy-deep"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
                  {filteredPosts.map((post, idx) => {
                    const isLead = idx === 0 && selectedCategory === "all" && !searchQuery;
                    return (
                      <article
                        key={post.id}
                        className={cn(
                          "card-scholarly group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 hover:border-primary/35",
                          isLead && "md:col-span-2 sm:p-6",
                        )}
                      >
                        <div className="space-y-3">
                          {/* Clean Single-Line Meta */}
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-md bg-primary px-2.5 py-0.5 text-[11px] font-semibold text-gold">
                              {post.categoryLabel}
                            </span>
                            <span className="text-[11px] font-medium text-slate-500">
                              {post.readTime} · {post.publishedAt}
                            </span>
                          </div>

                          {/* Title & Excerpt */}
                          <div>
                            <h2
                              className={cn(
                                "font-heading font-semibold leading-snug text-slate-950 transition-colors group-hover:text-primary",
                                isLead
                                  ? "text-xl sm:text-2xl"
                                  : "text-lg sm:text-[1.15rem]",
                              )}
                            >
                              {post.title}
                            </h2>
                            <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-slate-600 sm:text-sm">
                              {post.excerpt}
                            </p>
                          </div>

                          {/* Crisp Formula Preview */}
                          <div className="rounded-xl border-l-3 border-gold bg-gold-soft/45 px-3.5 py-2.5">
                            <p className="text-[10.5px] font-bold uppercase tracking-wider text-gold-deep">
                              {post.trickTitle}
                            </p>
                            <p className="mt-0.5 line-clamp-2 text-xs font-semibold leading-relaxed text-slate-900">
                              {post.trickFormula}
                            </p>
                          </div>
                        </div>

                        {/* Card Footer */}
                        <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                          <span className="truncate text-[11px] font-semibold text-slate-500">
                            {post.targetClass}
                          </span>
                          <button
                            type="button"
                            onClick={() => setActivePost(post)}
                            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-gold-deep"
                          >
                            <span>Read Lesson</span>
                            <ArrowRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right Sidebar */}
            <aside className="space-y-4 lg:col-span-4 lg:sticky lg:top-24">
              {/* Principal Author Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
                <div className="flex items-center gap-3">
                  <img
                    src={DIRECTOR_PROFILE.photoStageAction}
                    alt={DIRECTOR_PROFILE.name}
                    referrerPolicy="no-referrer"
                    className="h-11 w-11 shrink-0 rounded-full border border-slate-200 object-cover object-[50%_18%]"
                  />
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-semibold uppercase tracking-wider text-gold-deep">
                      Author · Principal
                    </p>
                    <p className="truncate font-heading text-base font-semibold text-slate-950">
                      {DIRECTOR_PROFILE.name}
                    </p>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-slate-600">
                  Grammar tricks, board writing craft, and doubt answers from
                  our Subhash Pally, Falakata classrooms.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-gold-deep transition-colors"
                >
                  <span>Principal Profile &amp; Certificates</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              {/* 60-Second Spoken Practice Timer */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-gold">
                      <Mic className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-slate-950">
                        60s Spoken Practice
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Point → Reason → Example
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-lg font-bold text-primary">
                    <Clock
                      className="h-4 w-4 text-gold-deep"
                      aria-hidden="true"
                    />
                    {String(timerSeconds).padStart(2, "0")}s
                  </span>
                </div>

                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${timerProgressPct}%` }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleToggleTimer}
                    className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-semibold text-white hover:bg-navy-deep transition-colors"
                  >
                    {timerRunning ? (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {timerSeconds === 0 ? "Restart" : "Start 60s"}
                        </span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleResetTimer}
                    className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 3. STUDENT DOUBTS & PRINCIPAL REPLIES */}
      <MotionReveal>
      <section
        id="doubts"
        className="border-b border-slate-200 bg-white py-7 sm:py-10"
      >
        <div className="site-container space-y-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-gold-deep">
                <span className="h-[2px] w-4 rounded-full bg-gold" />
                <span>Student Doubt Desk · Q&amp;A</span>
              </div>
              <h2 className="font-heading text-2xl font-semibold text-slate-950 sm:text-3xl">
                Student Doubts &amp;{" "}
                <span className="italic text-primary">Principal Replies</span>
              </h2>
              <p className="max-w-xl text-[13px] text-slate-600 sm:text-sm">
                Post your grammar or writing question below and Siddhartha Sir
                will reply clearly.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowDoubtForm((v) => !v)}
              className="inline-flex h-9.5 shrink-0 cursor-pointer items-center justify-center gap-1.5 self-start rounded-lg border border-slate-200 bg-surface-subtle px-3.5 text-xs font-semibold text-primary hover:border-primary/40 sm:self-auto lg:hidden"
            >
              <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{showDoubtForm ? "Hide Doubt Form" : "Ask a Doubt"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Post a Doubt Form */}
            <div
              className={cn(
                "rounded-2xl border border-slate-200 bg-surface-subtle/60 p-4 sm:p-6 lg:col-span-5",
                !showDoubtForm && "hidden lg:block",
              )}
            >
              <h3 className="font-heading text-lg font-semibold text-slate-950">
                Post a Doubt or Query
              </h3>
              <form onSubmit={handlePostDoubt} className="mt-3.5 space-y-3">
                <div>
                  <label
                    htmlFor="doubt-name"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Student Name
                  </label>
                  <input
                    id="doubt-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g., Riya Saha"
                    className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="doubt-class"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Class / Batch
                    </label>
                    <input
                      id="doubt-class"
                      type="text"
                      value={studentClass}
                      onChange={(e) => setStudentClass(e.target.value)}
                      placeholder="e.g., Class 9 EM"
                      className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="doubt-topic"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Topic
                    </label>
                    <select
                      id="doubt-topic"
                      value={doubtTopic}
                      onChange={(e) => setDoubtTopic(e.target.value)}
                      className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="Grammar Tricks">Grammar Tricks</option>
                      <option value="Board Writing">Board Writing</option>
                      <option value="Vocabulary & Idioms">
                        Vocabulary &amp; Idioms
                      </option>
                      <option value="Spoken Fluency">Spoken Fluency</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="doubt-question"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Your Question
                  </label>
                  <textarea
                    id="doubt-question"
                    rows={3}
                    value={doubtQuestion}
                    onChange={(e) => setDoubtQuestion(e.target.value)}
                    placeholder="Write your grammar or writing doubt here..."
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                {doubtError && (
                  <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800">
                    {doubtError}
                  </p>
                )}

                {doubtSuccess && (
                  <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-900">
                    Your doubt has been posted! You can also send it on WhatsApp
                    for a quick classroom reply.
                  </p>
                )}

                <div className="flex flex-col gap-2 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex h-10.5 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-4 text-xs font-semibold text-white transition-colors hover:bg-navy-deep sm:w-auto sm:flex-1"
                  >
                    <Send
                      className="h-3.5 w-3.5 text-gold"
                      aria-hidden="true"
                    />
                    <span>Post Doubt</span>
                  </button>
                  <a
                    href={INSTITUTE.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10.5 w-full items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-white px-3.5 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-50 sm:w-auto"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp Sir</span>
                  </a>
                </div>
              </form>
            </div>

            {/* Doubt Threads List */}
            <div className="space-y-3.5 lg:col-span-7">
              {doubts.map((doubt) => (
                <div
                  key={doubt.id}
                  className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-mist text-primary">
                        <User className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-slate-950">
                          {doubt.studentName}
                        </p>
                        <p className="truncate text-[11px] font-medium text-slate-500">
                          {doubt.studentClass} · {doubt.askedAt}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-md bg-surface-subtle px-2 py-0.5 text-[10.5px] font-semibold text-primary">
                      {doubt.topic}
                    </span>
                  </div>

                  <p className="text-[13px] leading-relaxed text-slate-800 sm:text-sm">
                    {doubt.question}
                  </p>

                  {doubt.principalReply ? (
                    <div className="space-y-1.5 rounded-xl border border-primary/15 bg-surface-mist/45 p-3.5 sm:p-4">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                          <ShieldCheck
                            className="h-4 w-4 shrink-0 text-gold-deep"
                            aria-hidden="true"
                          />
                          <span>Siddhartha Bhuimali (Principal)</span>
                        </span>
                        {doubt.repliedAt && (
                          <span className="text-[11px] text-slate-500">
                            {doubt.repliedAt}
                          </span>
                        )}
                      </div>
                      <p className="text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                        {doubt.principalReply}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2.5 border-t border-slate-100 pt-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
                          Awaiting Principal&apos;s Reply
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setReplyingToId(
                              replyingToId === doubt.id ? null : doubt.id,
                            );
                            setReplyDraft("");
                          }}
                          className="cursor-pointer text-xs font-semibold text-primary hover:underline"
                        >
                          {replyingToId === doubt.id
                            ? "Cancel"
                            : "Reply as Principal"}
                        </button>
                      </div>

                      {replyingToId === doubt.id && (
                        <div className="flex flex-col gap-2 sm:flex-row">
                          <input
                            type="text"
                            value={replyDraft}
                            onChange={(e) => setReplyDraft(e.target.value)}
                            placeholder="Write Principal's reply..."
                            aria-label="Write Principal's reply"
                            className="h-9.5 flex-1 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                          />
                          <button
                            type="button"
                            onClick={() => handleSavePrincipalReply(doubt.id)}
                            className="inline-flex h-9.5 cursor-pointer items-center justify-center rounded-lg bg-primary px-4 text-xs font-semibold text-white hover:bg-navy-deep"
                          >
                            Post Reply
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      </MotionReveal>

      {/* ARTICLE READER MODAL */}
      <Dialog
        open={activePost !== null}
        onOpenChange={(open) => {
          if (!open) setActivePost(null);
        }}
      >
        <DialogContent className="flex max-h-[90dvh] flex-col gap-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 sm:max-w-2xl">
          {activePost && (
            <>
              <DialogHeader className="shrink-0 border-b border-slate-200 bg-surface-subtle px-5 py-4 pr-12 text-left">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-primary px-2 py-0.5 text-[10.5px] font-semibold text-gold">
                    {activePost.categoryLabel}
                  </span>
                  <span className="text-[11px] font-medium text-slate-500">
                    {activePost.targetClass} · {activePost.readTime}
                  </span>
                </div>
                <DialogTitle className="mt-1.5 font-heading text-lg font-semibold leading-snug normal-case tracking-normal text-slate-950 sm:text-xl">
                  {activePost.title}
                </DialogTitle>
                <DialogDescription className="mt-1 text-xs leading-relaxed text-slate-600">
                  {activePost.excerpt}
                </DialogDescription>
              </DialogHeader>

              <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5">
                {/* Trick / Formula Box */}
                <div className="rounded-xl border border-gold/40 bg-gold-soft/55 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-deep">
                    <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{activePost.trickTitle}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold leading-relaxed text-slate-950">
                    {activePost.trickFormula}
                  </p>
                </div>

                {/* Common Mistake vs Correct Form */}
                {activePost.commonMistake && activePost.correctForm && (
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-700">
                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Common Mistake</span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-rose-950 sm:text-[13px]">
                        &ldquo;{activePost.commonMistake}&rdquo;
                      </p>
                    </div>
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                        <CheckCircle2
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        <span>Correct Form</span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-emerald-950 sm:text-[13px]">
                        &ldquo;{activePost.correctForm}&rdquo;
                      </p>
                    </div>
                  </div>
                )}

                {/* Key Points */}
                <div className="space-y-2">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
                    <BookOpen className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    <span>Key Takeaways</span>
                  </p>
                  <ul className="space-y-2 rounded-xl border border-slate-200 bg-surface-subtle/60 p-4">
                    {activePost.keyPoints.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-[13px]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Quick Practice */}
                {activePost.practicePrompt && activePost.practiceAnswer && (
                  <div className="space-y-2.5 rounded-xl border border-primary/15 bg-surface-mist/45 p-4">
                    <p className="text-xs font-bold text-primary">
                      Quick Practice: {activePost.practicePrompt}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleRevealAnswer(activePost.id)}
                      className="inline-flex h-8.5 cursor-pointer items-center gap-1.5 rounded-lg border border-primary/25 bg-white px-3 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
                    >
                      {revealedAnswerIds.includes(activePost.id) ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Hide Answer</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Check Answer</span>
                        </>
                      )}
                    </button>
                    {revealedAnswerIds.includes(activePost.id) && (
                      <p className="rounded-lg border border-emerald-200 bg-white px-3 py-2 text-xs font-semibold text-emerald-900">
                        Answer: {activePost.practiceAnswer}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-3">
                <span className="text-xs font-medium text-slate-500">
                  By {DIRECTOR_PROFILE.name}
                </span>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg bg-primary px-4 text-xs font-semibold text-white hover:bg-navy-deep"
                >
                  Done Reading
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
