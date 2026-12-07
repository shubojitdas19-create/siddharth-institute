import type { Metadata } from "next";
import { GalleryPageClient } from "@/components/institute/GalleryPageClient";
import { JsonLd } from "@/components/institute/JsonLd";
import { INSTITUTE } from "@/data/institute";
import { buildPageMetadata, getBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Campus Gallery — Phonic Fun, Reading, Grammar & CSC Olympiad",
  description: `Explore real offline classroom videos and photographs from ${INSTITUTE.brandTitle}, Subhash Pally, Falakata, Alipurduar — featuring Phonic Fun Spoken English batches, guided reading practice, weekly grammar tests, CSC Olympiad International exam sessions, and Annual Achievement Awards.`,
  path: "/gallery",
  keywords: [
    "Siddhartha Institute Gallery Falakata",
    "CSC Olympiad Exam Centre Falakata",
    "Phonic Fun Spoken English Class Videos",
    "Offline English Classroom Photos Alipurduar",
    "Weekly Grammar Test Falakata",
  ],
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ImageGallery",
          name: "Campus Life, Classrooms & CSC Olympiad Gallery",
          url: `${SITE_URL}/gallery`,
          publisher: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <GalleryPageClient />
    </>
  );
}
