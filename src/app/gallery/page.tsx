import type { Metadata } from "next";
import { GalleryPageClient } from "@/components/institute/GalleryPageClient";
import { INSTITUTE } from "@/data/institute";

export const metadata: Metadata = {
  title: "Photo & Video Gallery",
  description: `Explore 22 real classroom photographs and 2 live classroom video reels from ${INSTITUTE.brandTitle}, Subhash Pally, Falakata — including interactive English batches, Spoken English sessions, and Annual Achievement Award Giving Ceremonies.`,
};

export default function GalleryPage() {
  return <GalleryPageClient />;
}
