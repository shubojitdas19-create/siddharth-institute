import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { INSTITUTE } from "@/data/institute";
import { SiteShell } from "@/components/institute/SiteShell";
import { JsonLd } from "@/components/institute/JsonLd";
import {
  CORE_LOCAL_KEYWORDS,
  getOrganizationSchema,
  getWebsiteSchema,
  SITE_URL,
} from "@/lib/seo";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-heading",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    default: `${INSTITUTE.brandTitle} (${INSTITUTE.brandSubtitle}) | English & Spoken Coaching in Falakata, Alipurduar`,
    template: `%s | ${INSTITUTE.brandTitle}, Falakata`,
  },
  description:
    "Best offline English & Spoken English coaching in Subhash Pally, Falakata, Alipurduar (PIN 735211). ISO 9001:2026 Certified & Govt. Udyam MSME Registered institute led by Siddhartha Bhuimali. Classes 1–12 Academic English, Class 5 Medium-Specific & Class 11 Semester batches, 5-Level Spoken English Ladder, and Special Math & Science.",
  keywords: CORE_LOCAL_KEYWORDS,
  authors: [{ name: "Siddhartha Bhuimali", url: `${SITE_URL}/about` }],
  creator: INSTITUTE.brandTitle,
  publisher: INSTITUTE.brandTitle,
  category: "Education",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "IN-WB",
    "geo.placename": "Falakata, Alipurduar, West Bengal",
    "geo.position": "26.5228;89.2054",
    ICBM: "26.5228, 89.2054",
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "256x256" }],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    url: "/",
    title: `${INSTITUTE.brandTitle} (${INSTITUTE.brandSubtitle}) — Best English Coaching in Falakata, Alipurduar`,
    description:
      "Your Total English Solution in Subhash Pally, Falakata, Alipurduar. ISO 9001:2026 Certified & Udyam Registered. Classes 1–12 Academic English, 5-Level Spoken English Ladder, and Special Math & Science Batches.",
    type: "website",
    locale: "en_IN",
    siteName: INSTITUTE.fullName,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${INSTITUTE.brandTitle} (${INSTITUTE.brandSubtitle}) — Falakata, Alipurduar`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${INSTITUTE.brandTitle} (${INSTITUTE.brandSubtitle}) | Falakata`,
    description:
      "Premier offline English & Spoken English coaching institute in Subhash Pally, Falakata, Alipurduar led by Siddhartha Bhuimali.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full scroll-smooth antialiased bg-background",
        fraunces.variable,
        plusJakartaSans.variable,
      )}
    >
      <body className="min-h-full flex flex-col overflow-x-clip bg-background text-foreground font-sans selection:bg-primary/15 selection:text-primary">
        <JsonLd data={getOrganizationSchema()} />
        <JsonLd data={getWebsiteSchema()} />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
