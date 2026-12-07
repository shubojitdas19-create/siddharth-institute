import type { Metadata } from "next";
import { LegalPage } from "@/components/institute/LegalPage";
import { JsonLd } from "@/components/institute/JsonLd";
import { ADMISSION_POLICY } from "@/data/legal";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Admission & Fee Policy",
  description:
    "How offline admission, fee payment, batch selection, and withdrawals work at Siddhartha Institute for English, Subhash Pally, Falakata, Alipurduar.",
  path: "/admission-policy",
  keywords: ["Siddhartha Institute Admission Policy Falakata"],
});

export default function AdmissionPolicyPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Admission & Fee Policy", path: "/admission-policy" },
        ])}
      />
      <LegalPage doc={ADMISSION_POLICY} />
    </>
  );
}
