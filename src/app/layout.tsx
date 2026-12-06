import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { INSTITUTE } from "@/data/institute";
import { SiteShell } from "@/components/institute/SiteShell";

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
  metadataBase: new URL("https://siddharth-institute.vercel.app"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: `${INSTITUTE.brandTitle} (${INSTITUTE.brandSubtitle}) | Falakata, Alipurduar`,
    template: `%s | ${INSTITUTE.brandTitle}`,
  },
  description:
    "ISO 9001:2026 Certified & Govt. MSME / Udyam Registered offline English coaching institute in Subhash Pally, Falakata, Alipurduar led by Siddhartha Bhuimali. Classes 1–12 Academic Batches, 5-Level Spoken English Ladder, and Special Math & Science batches.",
  keywords: [
    "Siddhartha Institute for English",
    "Advance English Falakata",
    "English Coaching Falakata",
    "Spoken English Falakata Alipurduar",
    "Siddhartha Bhuimali English Teacher",
    "Class 11 Semester Wise English Coaching",
    "Offline English Tuition Subhash Pally Falakata",
  ],
  authors: [{ name: "Siddhartha Bhuimali" }],
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "256x256" }],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    url: "/",
    title: `${INSTITUTE.brandTitle} (${INSTITUTE.brandSubtitle}) — Learn English with Confidence`,
    description:
      "Your Total English Solution in Falakata, Alipurduar. ISO 9001:2026 Certified & Udyam Registered. Classes 1–12 Academic English, 5-Level Spoken English Ladder, and Special Math & Science Batches.",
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
    title: `${INSTITUTE.brandTitle} (${INSTITUTE.brandSubtitle})`,
    description:
      "Premier offline English coaching institute in Subhash Pally, Falakata, Alipurduar led by Siddhartha Bhuimali.",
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
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
