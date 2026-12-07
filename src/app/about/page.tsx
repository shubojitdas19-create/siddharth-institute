import type { Metadata } from "next";
import { AboutPageClient } from "@/components/institute/AboutPageClient";
import { JsonLd } from "@/components/institute/JsonLd";
import { INSTITUTE } from "@/data/institute";
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getFounderPersonSchema,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About & Faculty — Siddhartha Bhuimali | Falakata",
  description: `Learn about ${INSTITUTE.fullName}, established on 15 August 2015 in Subhash Pally, Falakata, Alipurduar, led by Founder & Centre Head Siddhartha Bhuimali (B.A. English Hons, D.El.Ed., CIET-NCERT & Google for Education Certified). ISO 9001:2026 Certified & Govt. Udyam MSME Registered (${INSTITUTE.udyamNumber}).`,
  path: "/about",
  keywords: [
    "Siddhartha Bhuimali English Teacher Falakata",
    "About Siddhartha Institute for English",
    "ISO 9001 2026 Certified Coaching Falakata",
    "Udyam Registered English Institute Alipurduar",
    "Best English Faculty Subhash Pally Falakata",
  ],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About & Faculty", path: "/about" },
        ])}
      />
      <JsonLd data={getFounderPersonSchema()} />
      <AboutPageClient />
    </>
  );
}
