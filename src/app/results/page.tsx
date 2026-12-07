import type { Metadata } from "next";
import { ResultsPageClient } from "@/components/institute/ResultsPageClient";
import { JsonLd } from "@/components/institute/JsonLd";
import { INSTITUTE } from "@/data/institute";
import { buildPageMetadata, getBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Results, ISO Certification & Official Awards | Falakata",
  description: `Inspect official credentials including ISO 9001:2026 Certification (${INSTITUTE.isoNumber}), Govt. of India Udyam MSME Registration (${INSTITUTE.udyamNumber}), CIET-NCERT & Google for Education certificates, Annual Achievement Awards, and 5.0-star parent reviews at ${INSTITUTE.brandTitle}, Falakata, Alipurduar.`,
  path: "/results",
  keywords: [
    "Siddhartha Institute Results Falakata",
    "ISO 9001 2026 English Institute Falakata",
    "Udyam MSME Registered Tuition Alipurduar",
    "English Coaching Reviews Falakata",
    "Annual Achievement Award Falakata",
  ],
});

export default function ResultsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Results & Awards", path: "/results" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Official Results, Certifications & Student Awards",
          url: `${SITE_URL}/results`,
          about: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <ResultsPageClient />
    </>
  );
}
