import type { Metadata } from "next";
import { HomePageClient } from "@/components/institute/HomePageClient";
import { JsonLd } from "@/components/institute/JsonLd";
import {
  buildPageMetadata,
  getHomeCourseListSchema,
  getHomeFaqSchema,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Siddhartha Institute for English (Advance English) | Falakata, Alipurduar",
  ogTitle:
    "Siddhartha Institute for English (Advance English) — Best English & Spoken Coaching in Falakata",
  description:
    "Best offline English & Spoken English coaching in Subhash Pally, Falakata, Alipurduar. ISO 9001:2026 Certified & Govt. Udyam MSME Registered institute by Siddhartha Bhuimali. Classes 1–12 Academic English, Class 5 English & Bengali Medium, Class 11 Semester 1–4, 5-Level Spoken English Ladder, and Special Math & Science.",
  path: "/",
  keywords: [
    "Class 1 to 12 English Tuition Falakata",
    "Class 11 Semester English Coaching Falakata",
    "Class 5 English Medium Tuition Falakata",
    "Class 5 Bengali Medium English Tuition",
    "Phonic Fun Spoken English Kids Falakata",
    "Special Math and Science Coaching Falakata",
    "CSC Olympiad Coaching Falakata",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={getHomeCourseListSchema()} />
      <JsonLd data={getHomeFaqSchema()} />
      <HomePageClient />
    </>
  );
}
