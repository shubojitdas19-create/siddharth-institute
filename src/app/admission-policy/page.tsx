import type { Metadata } from "next";
import { LegalPage } from "@/components/institute/LegalPage";
import { ADMISSION_POLICY } from "@/data/legal";

export const metadata: Metadata = {
  title: "Admission & Fee Policy",
  description:
    "How admission, fee payment, batch changes and withdrawals work at Siddhartha Institute for English, Falakata.",
  alternates: { canonical: "/admission-policy" },
};

export default function AdmissionPolicyPage() {
  return <LegalPage doc={ADMISSION_POLICY} />;
}
