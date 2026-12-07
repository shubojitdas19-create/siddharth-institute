import type { Metadata } from "next";
import { LegalPage } from "@/components/institute/LegalPage";
import { JsonLd } from "@/components/institute/JsonLd";
import { TERMS_AND_CONDITIONS } from "@/data/legal";
import { buildPageMetadata, getBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms that apply to using the Siddhartha Institute for English (siddharth-institute.in) website, enrolling a student, and attending offline classes in Falakata, Alipurduar.",
  path: "/terms",
  keywords: ["Siddhartha Institute Terms and Conditions"],
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms" },
        ])}
      />
      <LegalPage doc={TERMS_AND_CONDITIONS} />
    </>
  );
}
