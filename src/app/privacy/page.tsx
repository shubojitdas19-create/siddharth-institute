import type { Metadata } from "next";
import { LegalPage } from "@/components/institute/LegalPage";
import { PRIVACY_POLICY } from "@/data/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Siddhartha Institute for English collects, uses and protects the personal information of students, parents and guardians.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <LegalPage doc={PRIVACY_POLICY} />;
}
