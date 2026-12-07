import type { Metadata } from "next";
import { LegalPage } from "@/components/institute/LegalPage";
import { JsonLd } from "@/components/institute/JsonLd";
import { PRIVACY_POLICY } from "@/data/legal";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How Siddhartha Institute for English (siddharth-institute.in) collects, uses, and protects the personal information of students, parents, and guardians in Falakata.",
  path: "/privacy",
  keywords: ["Siddhartha Institute Privacy Policy"],
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />
      <LegalPage doc={PRIVACY_POLICY} />
    </>
  );
}
