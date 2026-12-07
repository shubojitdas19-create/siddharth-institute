import type { Metadata } from "next";
import { StudyCornerPageClient } from "@/components/institute/StudyCornerPageClient";
import { JsonLd } from "@/components/institute/JsonLd";
import { INSTITUTE } from "@/data/institute";
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getStudyCornerSchema,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Study Corner — Free English Grammar, Vocabulary & Spoken Tips",
  description: `Free interactive English study resources from ${INSTITUTE.brandTitle}, Falakata, Alipurduar — Grammar Tricks for Classes 6–12, Class 9–12 Board Writing Tips, Daily Vocabulary & Idioms flashcards, and Spoken English Fluency Drills mentored by Siddhartha Bhuimali.`,
  path: "/study-corner",
  keywords: [
    "English Grammar Tricks Classes 6 to 12",
    "WBCHSE Class 11 12 English Writing Tips",
    "Madhyamik English Grammar Preparation Falakata",
    "Free Spoken English Practice Falakata",
    "Vocabulary and Idioms Study Corner",
  ],
});

export default function StudyCornerPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Study Corner", path: "/study-corner" },
        ])}
      />
      <JsonLd data={getStudyCornerSchema()} />
      <StudyCornerPageClient />
    </>
  );
}
