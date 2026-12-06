import type { Metadata } from "next";
import { ResultsPageClient } from "@/components/institute/ResultsPageClient";
import { INSTITUTE } from "@/data/institute";

export const metadata: Metadata = {
  title: "Results, Awards & Official Certificates",
  description: `Inspect all 9 official certificates including Government of India Udyam MSME Registration (${INSTITUTE.udyamNumber}), CIET-NCERT & Google for Education credentials, Annual Achievement Award Giving Ceremony highlights, and verified parent testimonials from ${INSTITUTE.brandTitle}, Falakata.`,
};

export default function ResultsPage() {
  return <ResultsPageClient />;
}
