import type { Metadata } from "next";
import { AboutPageClient } from "@/components/institute/AboutPageClient";
import { INSTITUTE } from "@/data/institute";

export const metadata: Metadata = {
  title: "About & Faculty",
  description: `Learn about ${INSTITUTE.fullName} established on 15 August 2015 in Subhash Pally, Falakata, led by Founder & Centre Head Siddhartha Bhuimali (B.A. English Hons, D.El.Ed., CIET-NCERT & Google for Education Certified). Govt. MSME / Udyam Registered (${INSTITUTE.udyamNumber}).`,
};

export default function AboutPage() {
  return <AboutPageClient />;
}
