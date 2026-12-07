export function assetUrl(rawPath: string): string {
  return encodeURI(rawPath);
}

export interface AdvancePillar {
  number: string;
  title: string;
  summary: string;
  detail: string;
  metric: string;
}

export interface EnrollmentStep {
  step: string;
  title: string;
  description: string;
}

export interface InstituteStat {
  value: string;
  label: string;
  context: string;
}

export interface DirectorProfile {
  name: string;
  role: string;
  subtitle: string;
  experienceYears: number;
  experienceLabel: string;
  photoProfileCard: string;
  photoStageAction: string;
  photoClassroom: string;
  education: {
    degree: string;
    institutions: string;
    years: string;
  }[];
  certificationsSummary: string;
  languages: string[];
  bioSummary: string;
  extendedStory: string[];
  quote: string;
  teachingResponsibilities: string[];
  spokenActivities: string[];
}

const PORTAL_BASE_URL = (
  process.env.NEXT_PUBLIC_PORTAL_URL || "https://portal.siddharth-institute.in"
).replace(/\/+$/, "");

export const INSTITUTE = {
  fullName: "SIDDHARTHA INSTITUTE FOR ENGLISH (ADVANCE ENGLISH)",
  brandTitle: "Siddhartha Institute for English",
  brandSubtitle: "Advance English",
  tagline: "Your Total English Solution",
  logoPath: "/siddharth-logo.webp",
  establishedYear: 2015,
  establishedDate: "15 August 2015",
  teachingMode: "Offline Classroom Coaching",
  udyamNumber: "UDYAM-WB-01-0039403",
  isoStandard: "ISO 9001:2026",
  isoNumber: "180406202708ETS",
  nicClassification: "85491 — Academic Tutoring Services",
  googleRating: "5.0",
  googleReviewCount: "20+ Verified Reviews",
  portalBaseUrl: PORTAL_BASE_URL,
  studentPortalUrl: `${PORTAL_BASE_URL}/student/login`,
  staffPortalUrl: `${PORTAL_BASE_URL}/staff/login`,
  adminPortalUrl: `${PORTAL_BASE_URL}/login?next=%2Fadmin%2Facademic-management`,
  verifyStudentBaseUrl: `${PORTAL_BASE_URL}/verify/student`,
  contact: {
    phoneDisplay: "+91 73845 36117",
    phoneRaw: "+917384536117",
    whatsappUrl:
      "https://wa.me/917384536117?text=Hello%20Siddhartha%20Sir%2C%20I%20would%20like%20to%20enquire%20about%20offline%20admissions%20at%20Siddhartha%20Institute%20for%20English.",
    email: "bhuimalisiddhartha5@gmail.com",
    facebookUrl: "https://www.facebook.com/share/1DQyPKoAmL/",
    addressLine1: "Ward No. 10, Subhash Pally (1st Lane)",
    addressLine2: "Falakata, District Alipurduar",
    stateAndPin: "West Bengal, PIN - 735211",
    fullAddress:
      "Ward No. 10, Subhash Pally (1st Lane), Falakata, Alipurduar, West Bengal, PIN - 735211",
    shortAddress: "Subhash Pally, Falakata, Alipurduar – 735211",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Subhash+Pally,+Falakata,+Alipurduar,+West+Bengal+735211&output=embed",
    mapsDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Subhash+Pally+Falakata+Alipurduar+West+Bengal+735211",
    visitingHours: [
      { days: "Monday – Saturday", hours: "7:00 AM – 12:30 PM & 3:00 PM – 8:00 PM" },
      { days: "Sunday", hours: "Special Spoken Sessions & Parent Counseling (By Appointment)" },
    ],
  },
  announcements: [
    "Offline Admissions Open for 2027–28 Academic Session — Subhash Pally, Falakata",
    "ISO 9001:2026 Certified Institute (Quality Management System · Cert. 180406202708ETS)",
    "Class 11 Semester-Wise English Batches (Semester 1 to Semester 4) Now Enrolling",
    "5-Level Spoken English Fluency Ladder — From Phonic Fun Family to Advanced Spoken",
    "Government MSME / Udyam Registered Institute (UDYAM-WB-01-0039403)",
    "Dedicated Separate Batches for Class 5 English Medium & Class 5 Bengali Medium",
    "Special Mathematics & Special Science Batches Available Alongside English",
  ],
  trustStrip: [
    "Offline Classroom Mentorship",
    "Udyam Registered (MSME Govt. of India)",
    "Classes 1–12 & 5-Level Spoken English",
    "Falakata, Alipurduar (PIN 735211)",
  ],
  stats: [
    {
      value: "14+",
      label: "Years of Teaching Experience",
      context: "Mentoring learners across primary, secondary, and higher secondary stages",
    },
    {
      value: "2015",
      label: "Established in Falakata",
      context: "Over a decade of trusted offline classroom excellence in Subhash Pally",
    },
    {
      value: "5.0 ★",
      label: "Google Parent Rating",
      context: "Consistently top-rated across 20+ verified community reviews",
    },
    {
      value: "10",
      label: "Official Certifications",
      context: "ISO 9001:2026, Udyam MSME & CIET-NCERT / Google for Education credentials",
    },
  ] satisfies InstituteStat[],
  advancePillars: [
    {
      number: "01",
      title: "Deep Grammar Architecture",
      summary: "Structured mastery from foundational syntax to board-level precision.",
      detail:
        "Instead of rote memorization, students learn why English sentences work—building lasting command over tense systems, voice, narration, clauses, and error-free composition.",
      metric: "Classes 1–12 & Board Aligned",
    },
    {
      number: "02",
      title: "Real-World Spoken Fluency",
      summary: "Step-by-step stage confidence through our 5-level Spoken English ladder.",
      detail:
        "From early phonetics in Phonic Fun Family to fluent debate, role-play, storytelling, and speech delivery, every learner speaks in English inside a supportive offline peer group.",
      metric: "Role-Play · Storytelling · Speech",
    },
    {
      number: "03",
      title: "Individual Offline Attention",
      summary: "Face-to-face classroom guidance where no student is left behind.",
      detail:
        "Every notebook is checked personally, doubts are resolved in real time, and medium-specific batches (including separate Class 5 English & Bengali Medium tracks) match each child's pace.",
      metric: "100% In-Person Mentorship",
    },
    {
      number: "04",
      title: "Regular Assessments & Parent Connects",
      summary: "Measurable growth backed by transparent progress reporting.",
      detail:
        "Periodic class tests, semester-wise Class 11 evaluations, detailed progress reports, annual Achievement Award ceremonies, and direct parent-teacher meetings keep academic standards high.",
      metric: "Progress Reports & Annual Awards",
    },
  ] satisfies AdvancePillar[],
  enrollmentSteps: [
    {
      step: "01",
      title: "Submit Your Batch Inquiry",
      description:
        "Select your exact class, medium, Class 11 semester, or Spoken English level below to request a seat and schedule an offline visit.",
    },
    {
      step: "02",
      title: "Campus Counseling & Level Check",
      description:
        "Visit our Subhash Pally (1st Lane), Falakata classroom with your ward for a friendly interaction with Siddhartha Bhuimali to confirm the ideal batch.",
    },
    {
      step: "03",
      title: "Begin In-Person Classes",
      description:
        "Complete offline registration, receive your structured Advance English study schedule, and join regular face-to-face classroom sessions.",
    },
  ] satisfies EnrollmentStep[],
} as const;

export const DIRECTOR_PROFILE: DirectorProfile = {
  name: "Siddhartha Bhuimali",
  role: "Founder & Centre Head",
  subtitle: "Senior English Educator · BA English (Hons) · D.El.Ed. · CIET-NCERT Certified",
  experienceYears: 14,
  experienceLabel: "14 Years of Dedicated Teaching Experience",
  photoProfileCard: assetUrl("/About Teacher.webp"),
  photoStageAction: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.19.webp"),
  photoClassroom: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.05.webp"),
  education: [
    {
      degree: "B.A. in English (Honours)",
      institutions: "University of North Bengal (NBU) & IGNOU",
      years: "2013 & 2016",
    },
    {
      degree: "Diploma in Elementary Education (D.El.Ed.)",
      institutions: "Recognized Teacher Education Programme",
      years: "Child Pedagogy & Inclusive Classrooms",
    },
    {
      degree: "CIET-NCERT & Google for Education Certified",
      institutions: "Ministry of Education, Govt. of India (DIKSHA)",
      years: "Language Teaching, ICT, AI Pedagogy & School Transformation",
    },
  ],
  certificationsSummary:
    "Completed 8 national continuous professional development courses under CIET-NCERT, Google for Education, and DIKSHA covering ICT for Language Teaching, Digital Tools & AI Strategies, Inclusive Education, and School Leadership.",
  languages: ["English (Fluent)", "Bengali", "Hindi", "Nepali"],
  bioSummary:
    "Passionate and dedicated English teacher with 14 years of experience mentoring students across diverse age groups, mediums, and proficiency levels in Falakata. Skilled in crafting engaging lesson plans, integrating modern NCERT-aligned teaching methods, and fostering a disciplined yet warm offline classroom.",
  extendedStory: [
    "Founded on 15 August 2015 in Subhash Pally, Falakata, Siddhartha Institute for English (Advance English) grew out of a clear conviction: students in North Bengal deserve the same clarity of grammar, depth of comprehension, and fearless spoken fluency found in premier metropolitan schools.",
    "With an Honours foundation in English from North Bengal University and IGNOU, a D.El.Ed. qualification in pedagogy, and ongoing professional certifications from CIET-NCERT and Google for Education, Siddhartha Bhuimali bridges traditional classroom discipline with modern language-teaching techniques.",
    "Fluent across English, Bengali, Hindi, and Nepali, he connects effortlessly with learners from both Bengali Medium and English Medium backgrounds—guiding young children from their first phonetic words all the way to Class 11–12 semester mastery, board excellence, and IELTS/TOEFL readiness.",
  ],
  quote:
    "True command over English is never built through fear or memorization—it grows in an attentive classroom where every student reads deeply, writes with structure, and speaks without hesitation.",
  teachingResponsibilities: [
    "Design and deliver creative, structured lessons that steadily elevate students' English fluency and reading comprehension.",
    "Develop balanced Reading, Writing, Speaking, and Listening (LSRW) activities tailored to each student's medium and academic stage.",
    "Prepare ambitious learners for school board examinations, semester assessments, and international English proficiency tests such as IELTS and TOEFL.",
    "Provide regular individual progress reports and conduct dedicated parent-teacher meetings to ensure transparent academic growth.",
  ],
  spokenActivities: [
    "Interactive Role-Play",
    "Expressive Story Telling",
    "Stage Speech Delivery",
    "Structured Word Building",
  ],
};
