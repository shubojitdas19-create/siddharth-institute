import type { Metadata } from "next";
import { ContactPageClient } from "@/components/institute/ContactPageClient";
import { JsonLd } from "@/components/institute/JsonLd";
import { INSTITUTE } from "@/data/institute";
import { buildPageMetadata, getBreadcrumbSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact, Admission Desk & Subhash Pally Falakata Map",
  description: `Visit or contact ${INSTITUTE.brandTitle} at ${INSTITUTE.contact.fullAddress}. Call or WhatsApp ${INSTITUTE.contact.phoneDisplay}, email ${INSTITUTE.contact.email}, view classroom hours, and get directions to our Subhash Pally, Falakata, Alipurduar centre.`,
  path: "/contact",
  keywords: [
    "Siddhartha Institute Contact Number Falakata",
    "Subhash Pally Falakata English Tuition Address",
    "English Coaching Near Falakata PIN 735211",
    "Siddhartha Bhuimali Phone WhatsApp",
    "Offline English Admission Falakata",
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Siddhartha Institute for English — Falakata",
          url: `${SITE_URL}/contact`,
          mainEntity: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <ContactPageClient />
    </>
  );
}
