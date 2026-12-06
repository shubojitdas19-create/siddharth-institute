import type { Metadata } from "next";
import { StudyCornerPageClient } from "@/components/institute/StudyCornerPageClient";
import { INSTITUTE } from "@/data/institute";

export const metadata: Metadata = {
  title: "Study Corner — Grammar, Vocabulary & Board Writing",
  description: `Free interactive English study tools from ${INSTITUTE.brandTitle}, Falakata — Grammar Insights with self-checks, Daily Vocabulary & Idioms flashcards, Class 9–12 Board Writing Tips, and timed Spoken English Fluency Drills.`,
};

export default function StudyCornerPage() {
  return <StudyCornerPageClient />;
}
