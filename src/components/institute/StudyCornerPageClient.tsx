"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookMarked,
  BookOpenCheck,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Eye,
  EyeOff,
  FileText,
  Lightbulb,
  Mic,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import {
  BOARD_WRITING_TIPS,
  GRAMMAR_INSIGHTS,
  SPOKEN_FLUENCY_DRILLS,
  STUDY_TABS,
  VOCAB_IDIOM_CARDS,
  type StudyTabId,
} from "@/data/studyCorner";

const TAB_ICONS: Record<StudyTabId, typeof BookOpenCheck> = {
  grammar: BookOpenCheck,
  vocabulary: BookMarked,
  writing: FileText,
  spoken: Mic,
};

export function StudyCornerPageClient() {
  const [activeTab, setActiveTab] = useState<StudyTabId>("grammar");

  // Grammar self-check revealed state
  const [revealedGrammarIds, setRevealedGrammarIds] = useState<string[]>([]);

  // Vocabulary flashcards state
  const [flippedVocabIds, setFlippedVocabIds] = useState<string[]>([]);
  const [learnedVocabIds, setLearnedVocabIds] = useState<string[]>([]);

  // Board writing copy confirmation
  const [copiedWritingId, setCopiedWritingId] = useState<string | null>(null);

  // Interactive 60-second Spoken Fluency Practice Timer
  const [timerSeconds, setTimerSeconds] = useState(60);
  const [timerRunning, setTimerRunning] = useState(false);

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

  function toggleGrammarAnswer(id: string) {
    setRevealedGrammarIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function toggleVocabFlip(id: string) {
    setFlippedVocabIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function toggleVocabLearned(id: string) {
    setLearnedVocabIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function handleCopyOpening(id: string, text: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedWritingId(id);
    window.setTimeout(() => {
      setCopiedWritingId((curr) => (curr === id ? null : curr));
    }, 2000);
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

  const activeTabMeta = STUDY_TABS.find((t) => t.id === activeTab)!;
  const vocabProgressPct = Math.round(
    (learnedVocabIds.length / VOCAB_IDIOM_CARDS.length) * 100,
  );
  const timerProgressPct = Math.round(((60 - timerSeconds) / 60) * 100);

  return (
    <div className="bg-white">
      {/* 1. EDITORIAL HEADER & INTERACTIVE TAB BAR */}
      <section className="bg-white border-b border-slate-200 pt-8 pb-10 sm:pt-12 sm:pb-12 overflow-x-clip">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-7">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-slate-500"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-primary font-semibold">Study Corner</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-3.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-deep">
                <span className="h-[2px] w-5 rounded-full bg-gold" />
                <span>Free Advance English Practice Desk</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-[3.05rem] font-semibold leading-[1.09] text-slate-950">
                Sharpen Your Grammar, Vocabulary &amp;{" "}
                <span className="italic text-primary">Board Exam Craft</span>
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600 max-w-2xl">
                Interactive grammar checks, tap-to-reveal vocabulary flashcards,
                high-scoring Class 9–12 writing blueprints, and timed spoken
                fluency drills curated directly from Siddhartha Sir&apos;s
                offline Falakata classrooms.
              </p>
            </div>

            <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-surface-subtle/80 p-4 flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-gold">
                <Sparkles className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-950">
                  100% Free Student Resource
                </p>
                <p className="text-[11.5px] text-slate-600 leading-snug mt-0.5">
                  Updated with WBBSE, WBCHSE Semester &amp; CBSE-aligned tools.
                </p>
              </div>
            </div>
          </div>

          {/* Mobile-Safe Zero-Clip 4-Tab Selector Grid */}
          <div
            role="tablist"
            aria-label="Study Corner Modules"
            className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 pt-1"
          >
            {STUDY_TABS.map((tab) => {
              const Icon = TAB_ICONS[tab.id];
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-left rounded-xl border p-3.5 sm:p-4 transition-all ${
                    isActive
                      ? "border-primary bg-primary text-white shadow-editorial"
                      : "border-slate-200 bg-surface-subtle/60 text-slate-800 hover:border-primary/40 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        isActive
                          ? "bg-white/15 text-gold"
                          : "bg-white text-primary border border-slate-200"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span
                      className={`text-xs sm:text-sm font-bold leading-tight ${
                        isActive ? "text-white" : "text-slate-950"
                      }`}
                    >
                      {tab.label}
                    </span>
                  </div>
                  <p
                    className={`hidden sm:block mt-2 text-[11.5px] leading-snug ${
                      isActive ? "text-white/80" : "text-slate-500"
                    }`}
                  >
                    {tab.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. ACTIVE STUDY MODULE STAGE */}
      <section className="bg-surface-subtle border-b border-slate-200 py-12 sm:py-16 lg:py-20 overflow-x-clip">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-deep">
                Active Practice Module
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-slate-950">
                {activeTabMeta.label}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                {activeTabMeta.description}
              </p>
            </div>
          </div>

          {/* TAB 1: GRAMMAR INSIGHTS */}
          {activeTab === "grammar" && (
            <div
              key="tab-grammar"
              className="animate-gentle-rise grid grid-cols-1 lg:grid-cols-2 gap-5"
            >
              {GRAMMAR_INSIGHTS.map((item, idx) => {
                const isRevealed = revealedGrammarIds.includes(item.id);
                return (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-gold-deep bg-gold-soft px-2.5 py-0.5 rounded-md">
                          Rule 0{idx + 1}
                        </span>
                        <span className="text-[11px] font-semibold text-primary bg-surface-mist px-2.5 py-0.5 rounded-md">
                          {item.level}
                        </span>
                      </div>

                      <h3 className="font-heading text-xl font-semibold text-slate-950 leading-snug">
                        {item.topic}
                      </h3>

                      <p className="text-xs sm:text-[13.5px] font-medium text-slate-700 leading-relaxed">
                        {item.ruleSummary}
                      </p>

                      {/* Red-Pen Wrong vs Correct Contrast */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3.5 space-y-1">
                          <div className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-rose-700">
                            <XCircle className="h-3.5 w-3.5" />
                            <span>Common Error</span>
                          </div>
                          <p className="text-xs font-medium text-rose-950 line-through decoration-rose-400">
                            {item.commonMistake}
                          </p>
                        </div>

                        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 space-y-1">
                          <div className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-emerald-700">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>Advance English</span>
                          </div>
                          <p className="text-xs font-bold text-emerald-950">
                            {item.correctForm}
                          </p>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed bg-surface-subtle/80 rounded-lg p-3">
                        <strong className="text-slate-900">Why: </strong>
                        {item.explanation}
                      </p>
                    </div>

                    {/* Interactive Self-Check */}
                    <div className="rounded-xl border border-primary/15 bg-surface-mist/35 p-4 space-y-2.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <p className="text-[10.5px] font-bold uppercase tracking-wider text-primary">
                            Quick Self-Check
                          </p>
                          <p className="text-xs font-semibold text-slate-900">
                            {item.practicePrompt}
                          </p>
                        </div>
                      </div>

                      {isRevealed && (
                        <div className="rounded-lg bg-white border border-emerald-200 px-3 py-2.5 text-xs font-bold text-emerald-900 flex items-start gap-2">
                          <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item.practiceAnswer}</span>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => toggleGrammarAnswer(item.id)}
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-3.5 text-xs font-semibold text-white hover:bg-navy-deep transition-colors"
                      >
                        {isRevealed ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5 text-gold" />
                            <span>Hide Answer</span>
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5 text-gold" />
                            <span>Reveal Answer</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* TAB 2: INTERACTIVE VOCABULARY & IDIOMS FLASHCARDS */}
          {activeTab === "vocabulary" && (
            <div
              key="tab-vocab"
              className="animate-gentle-rise space-y-6"
            >
              {/* Mastery Progress Strip */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-700">
                      Session Vocabulary Mastery
                    </span>
                    <span className="font-mono text-primary font-bold">
                      {learnedVocabIds.length} / {VOCAB_IDIOM_CARDS.length} Learned ({vocabProgressPct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gold transition-all duration-500"
                      style={{ width: `${vocabProgressPct}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setFlippedVocabIds(VOCAB_IDIOM_CARDS.map((c) => c.id))
                    }
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-primary hover:border-primary hover:bg-surface-mist/40 transition-colors"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Reveal All</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFlippedVocabIds([]);
                      setLearnedVocabIds([]);
                    }}
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-primary hover:text-primary transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              {/* Flashcards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {VOCAB_IDIOM_CARDS.map((card) => {
                  const isFlipped = flippedVocabIds.includes(card.id);
                  const isLearned = learnedVocabIds.includes(card.id);
                  return (
                    <div
                      key={card.id}
                      className={`rounded-2xl border p-5 sm:p-6 flex flex-col justify-between transition-all min-h-[260px] ${
                        isLearned
                          ? "border-emerald-300 bg-emerald-50/35"
                          : isFlipped
                            ? "border-primary/35 bg-white shadow-editorial"
                            : "border-slate-200 bg-white hover:border-primary/40 shadow-sm"
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-md bg-gold-soft px-2.5 py-0.5 text-[10.5px] font-bold text-gold-deep">
                            {card.kind}
                          </span>
                          {isLearned && (
                            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-[10.5px] font-bold text-emerald-800">
                              <Check className="h-3 w-3" />
                              <span>Learned</span>
                            </span>
                          )}
                        </div>

                        <div>
                          <h3 className="font-heading text-2xl font-semibold text-slate-950 leading-tight">
                            {card.term}
                          </h3>
                          <p className="mt-1 font-mono text-xs text-slate-500">
                            {card.pronunciation}
                          </p>
                        </div>

                        {isFlipped ? (
                          <div className="space-y-3 pt-1 animate-gentle-rise">
                            <p className="text-xs sm:text-[13.5px] leading-relaxed text-slate-800 font-medium">
                              {card.meaning}
                            </p>
                            <div className="rounded-lg bg-surface-subtle border border-slate-200 p-3">
                              <p className="text-[10.5px] font-bold uppercase tracking-wider text-primary mb-1">
                                Example in Context
                              </p>
                              <p className="text-xs italic text-slate-700 leading-relaxed">
                                &ldquo;{card.exampleSentence}&rdquo;
                              </p>
                            </div>
                            <p className="text-[11.5px] font-semibold text-gold-deep flex items-center gap-1.5">
                              <Lightbulb className="h-3.5 w-3.5 shrink-0" />
                              <span>{card.synonymOrTip}</span>
                            </p>
                          </div>
                        ) : (
                          <div className="pt-4 pb-2">
                            <p className="text-xs text-slate-500 leading-relaxed">
                              Try recalling the meaning and forming a sentence
                              aloud before revealing the card.
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="pt-4 mt-4 border-t border-slate-100 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => toggleVocabFlip(card.id)}
                          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-semibold text-white hover:bg-navy-deep transition-colors"
                        >
                          {isFlipped ? (
                            <>
                              <EyeOff className="h-3.5 w-3.5 text-gold" />
                              <span>Hide</span>
                            </>
                          ) : (
                            <>
                              <Eye className="h-3.5 w-3.5 text-gold" />
                              <span>Reveal</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleVocabLearned(card.id)}
                          className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                            isLearned
                              ? "border-emerald-300 bg-emerald-100 text-emerald-900"
                              : "border-slate-300 bg-white text-slate-700 hover:border-primary hover:text-primary"
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>{isLearned ? "Mastered" : "Mark Done"}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: BOARD WRITING TIPS */}
          {activeTab === "writing" && (
            <div
              key="tab-writing"
              className="animate-gentle-rise grid grid-cols-1 lg:grid-cols-2 gap-5"
            >
              {BOARD_WRITING_TIPS.map((tip) => {
                const isCopied = copiedWritingId === tip.id;
                return (
                  <article
                    key={tip.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md bg-surface-mist px-2.5 py-1 text-[11px] font-semibold text-primary">
                          {tip.examScope}
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-gold-deep bg-gold-soft px-2.5 py-1 rounded-md">
                          {tip.wordLimit}
                        </span>
                      </div>

                      <h3 className="font-heading text-xl font-semibold text-slate-950">
                        {tip.formatTitle}
                      </h3>

                      <ol className="space-y-2.5">
                        {tip.structureSteps.map((step, sIdx) => (
                          <li
                            key={step}
                            className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed"
                          >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-primary text-[10.5px] font-mono font-bold text-gold mt-0.5">
                              {sIdx + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>

                      <div className="rounded-xl border border-gold/30 bg-gold-soft/55 p-3.5 flex items-start gap-2.5">
                        <Lightbulb className="h-4 w-4 text-gold-deep shrink-0 mt-0.5" />
                        <p className="text-xs text-slate-800 leading-relaxed">
                          <strong className="text-slate-950">
                            Scoring Secret:{" "}
                          </strong>
                          {tip.scoringSecret}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-surface-subtle p-4 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                          Model Opening / Strategy Cue
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyOpening(tip.id, tip.sampleOpening)
                          }
                          className="inline-flex h-7 items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 text-[11px] font-semibold text-primary hover:border-primary transition-colors"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-600" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-xs italic text-slate-800 leading-relaxed">
                        &ldquo;{tip.sampleOpening}&rdquo;
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* TAB 4: SPOKEN FLUENCY DRILLS + LIVE 60-SECOND TIMER */}
          {activeTab === "spoken" && (
            <div key="tab-spoken" className="animate-gentle-rise space-y-6">
              {/* Interactive 60-Second Spoken Practice Timer */}
              <div className="rounded-2xl bg-primary text-white p-5 sm:p-6 shadow-editorial">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                  <div className="md:col-span-7 space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold">
                      <Clock className="h-3.5 w-3.5" />
                      <span>Interactive Speaking Lab Timer</span>
                    </div>
                    <h3 className="font-heading text-xl sm:text-2xl font-semibold text-white">
                      60-Second Uninterrupted Speaking Challenge
                    </h3>
                    <p className="text-xs text-white/80 leading-relaxed">
                      Pick a prompt below, hit Start, and speak continuously in
                      English until the timer reaches zero—no pausing to
                      translate!
                    </p>
                  </div>

                  <div className="md:col-span-5 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-4 rounded-xl bg-white/10 border border-white/15 px-4 py-3">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-gold">
                          Remaining Time
                        </p>
                        <p className="font-mono text-3xl font-bold text-white leading-none mt-1">
                          00:{String(timerSeconds).padStart(2, "0")}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleToggleTimer}
                          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-gold px-4 text-xs font-bold text-slate-950 hover:bg-gold/90 transition-colors"
                        >
                          {timerRunning ? (
                            <>
                              <Pause className="h-3.5 w-3.5 fill-current" />
                              <span>Pause</span>
                            </>
                          ) : (
                            <>
                              <Play className="h-3.5 w-3.5 fill-current" />
                              <span>
                                {timerSeconds === 0 ? "Restart" : "Start"}
                              </span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={handleResetTimer}
                          aria-label="Reset 60-second speaking timer"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-colors"
                        >
                          <RotateCcw className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gold transition-all duration-300"
                        style={{ width: `${timerProgressPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 3 Classroom Spoken Drills */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {SPOKEN_FLUENCY_DRILLS.map((drill, idx) => (
                  <article
                    key={drill.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-gold-deep bg-gold-soft px-2.5 py-0.5 rounded-md">
                          Drill 0{idx + 1} · {drill.duration}
                        </span>
                        <span className="text-[11px] font-semibold text-primary">
                          {drill.spokenLevel}
                        </span>
                      </div>

                      <h3 className="font-heading text-xl font-semibold text-slate-950 leading-snug">
                        {drill.drillName}
                      </h3>

                      <p className="text-xs text-slate-600 leading-relaxed">
                        {drill.objective}
                      </p>

                      <ol className="space-y-2 pt-1">
                        {drill.steps.map((step, sIdx) => (
                          <li
                            key={step}
                            className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed"
                          >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-surface-mist text-[10.5px] font-mono font-bold text-primary mt-0.5">
                              {sIdx + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="rounded-xl border border-primary/15 bg-surface-subtle p-3.5">
                      <p className="text-[10.5px] font-bold uppercase tracking-wider text-gold-deep mb-1">
                        Practice Cue
                      </p>
                      <p className="text-xs font-semibold text-slate-800 leading-relaxed">
                        {drill.sampleCue}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. OFFLINE CLASSROOM COACHING CTA */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-primary text-white p-6 sm:p-10 shadow-editorial flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                From Self-Study to Personal Classroom Mastery
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold leading-tight text-white">
                Want Weekly Notebook Checks &amp;{" "}
                <span className="italic text-gold">Live Speaking Feedback?</span>
              </h2>
              <p className="text-xs sm:text-sm text-white/80">
                Join our offline batches at Subhash Pally (1st Lane), Falakata
                for Classes 1–12, Class 11 Semester 1–4, and our 5-Level Spoken
                English Ladder.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <Link
                href="/#admissions"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gold px-6 text-sm font-bold text-slate-950 hover:bg-gold/90 transition-colors"
              >
                <span>Reserve Your Batch Seat</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#courses"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
              >
                <span>Explore All Batches</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
