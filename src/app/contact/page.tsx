import type { Metadata } from "next";
import { ContactPageClient } from "@/components/institute/ContactPageClient";
import { INSTITUTE } from "@/data/institute";

export const metadata: Metadata = {
  title: "Contact Us & Falakata Campus Map",
  description: `Contact ${INSTITUTE.brandTitle} at ${INSTITUTE.contact.fullAddress}. Call or WhatsApp ${INSTITUTE.contact.phoneDisplay}, email ${INSTITUTE.contact.email}, view visiting hours, or locate our Subhash Pally, Falakata classroom on the map.`,
};

export default function ContactPage() {
  return <ContactPageClient />;
}
