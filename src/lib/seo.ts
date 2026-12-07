import type { Metadata } from "next";
import { DIRECTOR_PROFILE, INSTITUTE } from "@/data/institute";
import { STUDY_BLOG_POSTS } from "@/data/studyCorner";

export const SITE_URL = "https://siddharth-institute.in";

export const CORE_LOCAL_KEYWORDS = [
  "Siddharth Institute",
  "Siddhartha Institute",
  "Siddhartha Institute for English",
  "Siddharth Institute Falakata",
  "siddharth-institute.in",
  "Advance English Falakata",
  "English Coaching Falakata",
  "Best English Tuition in Falakata",
  "Spoken English Classes Falakata",
  "Spoken English Coaching Alipurduar",
  "English Teacher Falakata",
  "Siddhartha Bhuimali",
  "Subhash Pally Falakata Coaching",
  "Offline English Coaching Alipurduar",
  "English Tuition Near Me Falakata",
  "Alipurduar District English Coaching",
  "North Bengal English Coaching",
];

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  ogTitle,
  ogDescription,
}: PageMetadataOptions): Metadata {
  const fullTitle = ogTitle ?? `${title} | ${INSTITUTE.brandTitle}`;
  const fullDescription = ogDescription ?? description;
  const mergedKeywords = Array.from(new Set([...keywords, ...CORE_LOCAL_KEYWORDS]));

  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      url: path,
      title: fullTitle,
      description: fullDescription,
      type: "website",
      locale: "en_IN",
      siteName: INSTITUTE.fullName,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${INSTITUTE.brandTitle} (${INSTITUTE.brandSubtitle}) — Subhash Pally, Falakata, Alipurduar`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: fullDescription,
      images: ["/og-image.png"],
    },
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: INSTITUTE.fullName,
    legalName: INSTITUTE.brandTitle,
    alternateName: [
      "Siddharth Institute",
      "Siddhartha Institute",
      "Siddhartha Institute for English",
      "Advance English",
      "Advance English Falakata",
      "Siddharth Institute Falakata",
    ],
    url: SITE_URL,
    logo: `${SITE_URL}/siddharth-logo.webp`,
    image: [
      `${SITE_URL}/og-image.png`,
      `${SITE_URL}/siddharth-logo.webp`,
      `${SITE_URL}/About%20Teacher.webp`,
    ],
    description:
      "ISO 9001:2026 Certified and Govt. of India Udyam MSME Registered offline English coaching institute in Subhash Pally, Falakata, Alipurduar, West Bengal led by Siddhartha Bhuimali. Offering Classes 1–12 Academic English (including Class 5 English & Bengali Medium and Class 11 Semester 1–4), 5-Level Spoken English Ladder, and Special Mathematics & Science batches.",
    slogan: INSTITUTE.tagline,
    foundingDate: "2015-08-15",
    telephone: INSTITUTE.contact.phoneRaw,
    email: INSTITUTE.contact.email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: INSTITUTE.contact.addressLine1,
      addressLocality: "Falakata",
      addressRegion: "West Bengal",
      postalCode: "735211",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 26.5228,
      longitude: 89.2054,
    },
    hasMap: INSTITUTE.contact.mapsDirectionsUrl,
    areaServed: [
      { "@type": "City", name: "Falakata" },
      { "@type": "Place", name: "Subhash Pally, Falakata" },
      { "@type": "AdministrativeArea", name: "Alipurduar District" },
      { "@type": "City", name: "Madarihat" },
      { "@type": "City", name: "Birpara" },
      { "@type": "City", name: "Dhupguri" },
      { "@type": "City", name: "Alipurduar" },
      { "@type": "City", name: "Cooch Behar" },
      { "@type": "Place", name: "North Bengal" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "07:00",
        closes: "12:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "15:00",
        closes: "20:00",
      },
    ],
    founder: {
      "@type": "Person",
      "@id": `${SITE_URL}/#founder`,
      name: DIRECTOR_PROFILE.name,
      jobTitle: DIRECTOR_PROFILE.role,
      knowsLanguage: DIRECTOR_PROFILE.languages,
    },
    sameAs: [INSTITUTE.contact.facebookUrl],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      bestRating: "5",
      worstRating: "1",
      ratingCount: "20",
    },
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "ISO 9001:2026 Quality Management System Certification",
        recognizedBy: {
          "@type": "Organization",
          name: "ETS Certification",
        },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: `Government of India MSME Udyam Registration (${INSTITUTE.udyamNumber})`,
        recognizedBy: {
          "@type": "Organization",
          name: "Ministry of Micro, Small and Medium Enterprises, Government of India",
        },
      },
    ],
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: INSTITUTE.brandTitle,
    alternateName: [
      "Siddharth Institute",
      "Advance English Falakata",
      "Siddhartha Institute for English",
    ],
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    inLanguage: "en-IN",
  };
}

export function getBreadcrumbSchema(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function getHomeCourseListSchema() {
  const courses = [
    {
      name: "Classes 1–12 School Academic English Coaching",
      description:
        "Structured offline English grammar, reading comprehension, and board/semester exam preparation for Primary, Secondary, and Higher Secondary students in Falakata.",
    },
    {
      name: "Class 5 Separate English Medium & Bengali Medium Batches",
      description:
        "Medium-specific offline English batches tailored separately for Class 5 English Medium and Bengali Medium students in Subhash Pally, Falakata.",
    },
    {
      name: "Class 11 Semester-Wise English Coaching (Semester 1 to Semester 4)",
      description:
        "Dedicated WBCHSE semester-wise English preparation covering prose, poetry, grammar, and rapid comprehension in Falakata.",
    },
    {
      name: "5-Level Spoken English Fluency Ladder (Phonic Fun to Advanced Spoken)",
      description:
        "Progressive offline Spoken English training from Level 1 Phonic Fun Family to stage speaking, role-play, debate, and IELTS/TOEFL readiness.",
    },
    {
      name: "Special Mathematics & Science Batches",
      description:
        "Focused offline conceptual Mathematics and Science coaching alongside English in Falakata, Alipurduar.",
    },
  ];

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Courses Offered at Siddhartha Institute for English, Falakata",
    itemListElement: courses.map((course, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Course",
        name: course.name,
        description: course.description,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        availableLanguage: ["en", "bn", "hi", "ne"],
      },
    })),
  };
}

export function getHomeFaqSchema() {
  const faqs = [
    {
      question:
        "Where is Siddhartha Institute for English located in Falakata?",
      answer: `${INSTITUTE.brandTitle} (${INSTITUTE.brandSubtitle}) is located at ${INSTITUTE.contact.fullAddress}. Call or WhatsApp ${INSTITUTE.contact.phoneDisplay} for offline admission and batch timings.`,
    },
    {
      question:
        "Which classes and Spoken English courses are offered at Siddhartha Institute?",
      answer:
        "We offer offline School Academic English batches for Classes 1 to 12 (including separate Class 5 English Medium and Bengali Medium batches and Class 11 Semester 1–4 coaching), a 5-Level Spoken English Fluency Ladder starting from Phonic Fun Family, and Special Mathematics & Science batches.",
    },
    {
      question:
        "Is Siddhartha Institute for English certified and government registered?",
      answer: `Yes. Established on 15 August 2015 by Siddhartha Bhuimali, the institute is ISO 9001:2026 Certified (Cert. ${INSTITUTE.isoNumber}) and Government of India MSME / Udyam Registered (${INSTITUTE.udyamNumber}).`,
    },
    {
      question:
        "Who teaches at Siddhartha Institute for English in Falakata?",
      answer:
        "Classes are mentored offline by Founder & Centre Head Siddhartha Bhuimali (B.A. English Hons from NBU & IGNOU, D.El.Ed., and CIET-NCERT & Google for Education Certified) with 14+ years of teaching experience.",
    },
  ];

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getFounderPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#founder`,
    name: DIRECTOR_PROFILE.name,
    jobTitle: DIRECTOR_PROFILE.role,
    worksFor: {
      "@id": `${SITE_URL}/#organization`,
    },
    description: DIRECTOR_PROFILE.bioSummary,
    knowsLanguage: DIRECTOR_PROFILE.languages,
    hasCredential: DIRECTOR_PROFILE.education.map((edu) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: edu.degree,
      recognizedBy: {
        "@type": "Organization",
        name: edu.institutions,
      },
    })),
  };
}

export function getStudyCornerSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Study Corner — Free English Grammar, Vocabulary & Spoken Practice",
    url: `${SITE_URL}/study-corner`,
    about: "English Grammar, Board Writing, Vocabulary, and Spoken English Fluency",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: STUDY_BLOG_POSTS.map((post, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "LearningResource",
          name: post.title,
          description: post.excerpt,
          educationalLevel: post.targetClass,
          learningResourceType: post.categoryLabel,
          author: {
            "@id": `${SITE_URL}/#founder`,
          },
        },
      })),
    },
  };
}
