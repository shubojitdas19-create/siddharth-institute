import type { Metadata } from "next";
import { LegalPage } from "@/components/institute/LegalPage";
import { TERMS_AND_CONDITIONS } from "@/data/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms that apply to using the Siddhartha Institute for English website, enrolling a student and attending offline classes in Falakata.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalPage doc={TERMS_AND_CONDITIONS} />;
}
