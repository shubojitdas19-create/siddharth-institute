import { assetUrl } from "./institute";

export type CertificateCategory =
  | "Institutional Registration"
  | "Language & EdTech"
  | "Leadership & Pedagogy"
  | "Inclusive Education & Wellbeing";

export interface CertificateRecord {
  id: string;
  title: string;
  shortTitle: string;
  issuer: string;
  date: string;
  category: CertificateCategory;
  credentialCode?: string;
  durationOrScore?: string;
  recipient: string;
  summary: string;
  pdfUrl: string;
  previewImageUrl: string;
  orientation: "landscape" | "portrait";
  filename: string;
  featured?: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  batchContext: string;
  outcome: string;
}

export interface AwardHighlight {
  id: string;
  title: string;
  subtitle: string;
  caption: string;
  imageUrl: string;
  orientation: "landscape" | "portrait";
}

export const CERTIFICATES: CertificateRecord[] = [
  {
    id: "iso-9001-2026-registration",
    title: "ISO 9001:2026 — Quality Management System Registration",
    shortTitle: "ISO 9001:2026 Certified",
    issuer: "ETS Certification (www.etscert.in)",
    date: "Issued 02 Dec 2026 · Valid till 01 Dec 2029",
    category: "Institutional Registration",
    credentialCode: "180406202708ETS",
    durationOrScore: "English Coaching & Educational Services",
    recipient: "Siddhartha Institute for English (Advance English)",
    summary:
      "Independently assessed and certified compliant with ISO 9001:2026 Quality Management System standards for English Coaching and Educational Services in Subhash Pally, Falakata.",
    pdfUrl: assetUrl("/Achievements/ISO-9001-2026-Certificate.pdf"),
    previewImageUrl: assetUrl("/Achievements/previews/iso-9001-2026.jpg"),
    orientation: "portrait",
    filename: "ISO-9001-2026-Certificate.pdf",
    featured: true,
  },
  {
    id: "udyam-msme-registration",
    title: "Government of India — Udyam MSME Registration Certificate",
    shortTitle: "Govt. Udyam MSME Registration",
    issuer: "Ministry of Micro, Small & Medium Enterprises (Govt. of India)",
    date: "Registered 06 Nov 2026 · Est. 15 Aug 2015",
    category: "Institutional Registration",
    credentialCode: "UDYAM-WB-01-0039403",
    durationOrScore: "NIC 85491 · Academic Tutoring Services",
    recipient: "Siddhartha Institute for English (Advance English)",
    summary:
      "Official Government of India MSME Udyam registration recognizing Siddhartha Institute for English (Advance English) as a verified Micro Services educational enterprise in Subhash Pally, Falakata, Alipurduar.",
    pdfUrl: assetUrl("/Achievements/Udyam Registration Certificate.pdf"),
    previewImageUrl: assetUrl("/Achievements/previews/udyam-registration.webp"),
    orientation: "portrait",
    filename: "Udyam Registration Certificate.pdf",
    featured: true,
  },
  {
    id: "ncert-google-ai-education",
    title: "AI in Education: Empowering Educators for a Future Ready India",
    shortTitle: "AI in Education (NCERT & Google)",
    issuer: "NCERT & Google for Education via DIKSHA",
    date: "2026",
    category: "Language & EdTech",
    durationOrScore: "Joint National Certification",
    recipient: "Siddhartha Bhuimali",
    summary:
      "Joint certificate course organized by NCERT and Google for Education preparing forward-thinking educators to build future-ready student learning environments.",
    pdfUrl: assetUrl("/Achievements/Certificate-2.pdf"),
    previewImageUrl: assetUrl("/Achievements/previews/certificate-2.webp"),
    orientation: "landscape",
    filename: "Certificate-2.pdf",
    featured: true,
  },
  {
    id: "ncert-ict-languages",
    title: "ICT for Teaching and Learning of Languages",
    shortTitle: "ICT for Teaching Languages",
    issuer: "CIET – NCERT, Sri Aurobindo Marg, New Delhi",
    date: "09 October 2026",
    category: "Language & EdTech",
    durationOrScore: "8 Hours Intensive Course",
    recipient: "Siddhartha Bhuimali",
    summary:
      "Completed an 8-hour national CIET-NCERT training programme dedicated to modern pedagogy and information technology integration for English and language instruction.",
    pdfUrl: assetUrl("/Achievements/Certificate-6.pdf"),
    previewImageUrl: assetUrl("/Achievements/previews/certificate-6.webp"),
    orientation: "landscape",
    filename: "Certificate-6.pdf",
    featured: true,
  },
  {
    id: "ncert-digital-ai-language",
    title: "Leveraging Digital Tools and AI Strategies in Language Teaching",
    shortTitle: "Digital Tools & AI in Language",
    issuer: "CIET – NCERT, New Delhi (AI Cell / DIKSHA)",
    date: "24 September 2026",
    category: "Language & EdTech",
    durationOrScore: "4 Hours Specialized Training",
    recipient: "Siddhartha Bhuimali",
    summary:
      "Specialized certification from the AI Cell of CIET-NCERT focused on integrating modern digital tools and structured AI strategies into effective language classrooms.",
    pdfUrl: assetUrl("/Achievements/Certificate-4.pdf"),
    previewImageUrl: assetUrl("/Achievements/previews/certificate-4.webp"),
    orientation: "landscape",
    filename: "Certificate-4.pdf",
    featured: true,
  },
  {
    id: "ncert-google-school-transformation",
    title: "Innovate & Lead: School Transformation Strategies",
    shortTitle: "Innovate & Lead: School Transformation",
    issuer: "CIET – NCERT, New Delhi & Google for Education",
    date: "13 September 2026",
    category: "Leadership & Pedagogy",
    durationOrScore: "8 Hours Leadership Programme",
    recipient: "Siddhartha Bhuimali",
    summary:
      "Leadership certification jointly offered by CIET-NCERT and Google for Education on institutional quality, classroom transformation, and student-centered mentoring.",
    pdfUrl: assetUrl("/Achievements/Certificate-1.pdf"),
    previewImageUrl: assetUrl("/Achievements/previews/certificate-1.webp"),
    orientation: "landscape",
    filename: "Certificate-1.pdf",
  },
  {
    id: "ncert-google-digital-pedagogy",
    title: "Transforming Social Science Teaching through Digital Technologies",
    shortTitle: "Digital Technologies in Teaching",
    issuer: "CIET – NCERT, New Delhi & Google for Education",
    date: "17 September 2026",
    category: "Leadership & Pedagogy",
    durationOrScore: "5 Hours Certified Programme",
    recipient: "Siddhartha Bhuimali",
    summary:
      "Completed collaborative CIET-NCERT and Google for Education certification exploring interactive classroom tools and visual learning frameworks.",
    pdfUrl: assetUrl("/Achievements/Completion_Certification.pdf"),
    previewImageUrl: assetUrl(
      "/Achievements/previews/completion-certification.webp",
    ),
    orientation: "landscape",
    filename: "Completion_Certification.pdf",
  },
  {
    id: "ncert-inclusive-autism",
    title: "Understanding Autism: Seeing Strength Beyond Difference",
    shortTitle: "Understanding Autism (Inclusive Ed.)",
    issuer: "CIET – NCERT, Ministry of Education",
    date: "02 October 2026",
    category: "Inclusive Education & Wellbeing",
    durationOrScore: "8 Hours CPD · 70%+ Marks Secured",
    recipient: "Siddhartha Bhuimali",
    summary:
      "Continuous Professional Development certification demonstrating commitment to patient, empathetic, and inclusive classroom teaching for every child's individual strengths.",
    pdfUrl: assetUrl("/Achievements/Certificate-5.pdf"),
    previewImageUrl: assetUrl("/Achievements/previews/certificate-5.webp"),
    orientation: "landscape",
    filename: "Certificate-5.pdf",
  },
  {
    id: "ncert-healthy-lives",
    title:
      "Promoting Healthy Lives: Preventing Deficiencies, Diseases & Developmental Delays",
    shortTitle: "Promoting Healthy Lives (CPD)",
    issuer: "CIET – NCERT, Ministry of Education",
    date: "07 September 2026",
    category: "Inclusive Education & Wellbeing",
    durationOrScore: "8 Hours CPD · 70%+ Marks Secured",
    recipient: "Siddhartha Bhuimali",
    summary:
      "Continuous Professional Development training equipping educators to recognize early developmental needs and nurture healthy, attentive learning habits in students.",
    pdfUrl: assetUrl("/Achievements/Certificate.pdf"),
    previewImageUrl: assetUrl("/Achievements/previews/certificate.webp"),
    orientation: "landscape",
    filename: "Certificate.pdf",
  },
  {
    id: "diksha-time-management",
    title: "Time Management for Academic Excellence",
    shortTitle: "Time Management Certification",
    issuer: "School Education Department, UT of Ladakh via DIKSHA",
    date: "04 November 2026",
    category: "Leadership & Pedagogy",
    durationOrScore: "DIKSHA Certified Course",
    recipient: "Siddhartha Bhuimali",
    summary:
      "National DIKSHA certification on structured academic scheduling, classroom pacing, and helping students manage study routines and examination time effectively.",
    pdfUrl: assetUrl("/Achievements/Certificate-7.pdf"),
    previewImageUrl: assetUrl("/Achievements/previews/certificate-7.webp"),
    orientation: "landscape",
    filename: "Certificate-7.pdf",
  },
];

export const FEATURED_CERTIFICATES = CERTIFICATES.filter((c) => c.featured);

export const AWARD_CEREMONY_HIGHLIGHTS: AwardHighlight[] = [
  {
    id: "award-stage-stars",
    title: "Celebrating Our Young Achievers",
    subtitle: "Annual Achievement Award Giving Ceremony",
    caption:
      "Siddhartha Bhuimali alongside smiling trophy and medal recipients recognized for top academic consistency and spoken English progress.",
    imageUrl: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.18.webp"),
    orientation: "landscape",
  },
  {
    id: "award-full-group",
    title: "The Institute Honour Roll on Stage",
    subtitle: "Annual Recognition Night · Falakata",
    caption:
      "Full cohort of prize winners, mentors, and faculty gathered on stage celebrating a year of dedicated classroom effort.",
    imageUrl: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.18 (2).webp"),
    orientation: "landscape",
  },
  {
    id: "award-trophy-presentation",
    title: "Recognizing Excellence in Advance English",
    subtitle: "Merit Trophy Presentation",
    caption:
      "Guest of honour presenting the achievement trophy to a deserving student while parents and peers applaud from the audience.",
    imageUrl: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.20 (2).webp"),
    orientation: "landscape",
  },
  {
    id: "award-campus-winners",
    title: "Pride of Our Falakata Batches",
    subtitle: "Campus Trophy Holders",
    caption:
      "Primary and middle-school learners proudly displaying their academic trophies outside the coaching campus.",
    imageUrl: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.28.webp"),
    orientation: "landscape",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "testimonial-parent-class5-bm",
    quote:
      "Having a separate Class 5 Bengali Medium batch made all the difference for my son. Before joining, he feared English grammar; within one academic term, he began writing his own answers cleanly and even scored top marks in his school unit tests.",
    name: "Subrata Roy",
    role: "Parent of Class 5 Student (Bengali Medium)",
    batchContext: "Primary Wing · Falakata",
    outcome: "Moved from English hesitation to independent writing in 1 term",
  },
  {
    id: "testimonial-student-class11",
    quote:
      "When Class 11 shifted to the semester system, I was unsure how to prepare for both objective and descriptive papers. Siddhartha Sir's dedicated Semester 1 to Semester 4 guidance, structured notes, and timed mock tests gave me complete clarity.",
    name: "Ananya Das",
    role: "Higher Secondary Student",
    batchContext: "Class 11 Semester-Wise & Class 12 Batch",
    outcome: "Achieved 90%+ consistency across Higher Secondary English papers",
  },
  {
    id: "testimonial-parent-spoken",
    quote:
      "My daughter started in Phonic Fun Family and progressed through Spoken English levels. Through storytelling, role-play, and the annual stage ceremony, her pronunciation and confidence in front of teachers have transformed completely.",
    name: "Mousumi Sengupta",
    role: "Parent of Spoken English & Primary Batch Student",
    batchContext: "Spoken English Ladder · Subhash Pally",
    outcome: "Won stage recognition at the Annual Achievement Award Ceremony",
  },
  {
    id: "testimonial-student-class10",
    quote:
      "What sets Advance English apart is personal attention. Sir checks every notebook line by line, explains why a grammatical error happens, and conducts regular parent meetings so we stay disciplined right up to board exams.",
    name: "Rohan Chakraborty",
    role: "Secondary Board Candidate",
    batchContext: "Class 10 All Mediums Batch",
    outcome: "Built error-free grammar & structured unseen comprehension speed",
  },
];

export interface SubjectMark {
  subject: string;
  maxMarks: number;
  obtained: number;
  grade: string;
}

export interface StudentResultRecord {
  id: string;
  rollNo: string;
  studentName: string;
  batch: string;
  examTitle: string;
  examType: "Academic" | "Semester" | "Spoken";
  session: string;
  publishedDate: string;
  percentage: number;
  grade: string;
  rankOrRemark: string;
  subjects: SubjectMark[];
}

export const STUDENT_RESULTS: StudentResultRecord[] = [
  {
    id: "res-101",
    rollNo: "SIE-2026-101",
    studentName: "Ananya Das",
    batch: "Class 11 · Semester 2",
    examTitle: "Higher Secondary Semester 2 Mock",
    examType: "Semester",
    session: "2026–27",
    publishedDate: "28 Nov 2026",
    percentage: 94,
    grade: "A+ (Distinction)",
    rankOrRemark: "1st in Batch · Merit Certificate",
    subjects: [
      { subject: "Prose & Poetry Comprehension", maxMarks: 25, obtained: 24, grade: "A+" },
      { subject: "Applied Grammar & Syntax", maxMarks: 25, obtained: 23, grade: "A+" },
      { subject: "Editorial & Formal Writing", maxMarks: 25, obtained: 24, grade: "A+" },
      { subject: "Oral & Viva Evaluation", maxMarks: 25, obtained: 23, grade: "A+" },
    ],
  },
  {
    id: "res-102",
    rollNo: "SIE-2026-102",
    studentName: "Rohan Chakraborty",
    batch: "Class 10 · English Medium",
    examTitle: "Annual Pre-Board Assessment",
    examType: "Academic",
    session: "2026–27",
    publishedDate: "25 Nov 2026",
    percentage: 91,
    grade: "A+ (Distinction)",
    rankOrRemark: "Top 3 · Honour Roll",
    subjects: [
      { subject: "Unseen Reading & Vocabulary", maxMarks: 25, obtained: 23, grade: "A+" },
      { subject: "Voice, Narration & Clauses", maxMarks: 25, obtained: 24, grade: "A+" },
      { subject: "Notice, Letter & Report", maxMarks: 25, obtained: 22, grade: "A" },
      { subject: "Notebook & Class Discipline", maxMarks: 25, obtained: 22, grade: "A" },
    ],
  },
  {
    id: "res-103",
    rollNo: "SIE-2026-103",
    studentName: "Soham Roy",
    batch: "Class 5 · Bengali Medium",
    examTitle: "Annual Foundation Evaluation",
    examType: "Academic",
    session: "2026–27",
    publishedDate: "22 Nov 2026",
    percentage: 89,
    grade: "A (Merit)",
    rankOrRemark: "Best Progress Award",
    subjects: [
      { subject: "Basic Tenses & Sentence Framing", maxMarks: 25, obtained: 23, grade: "A+" },
      { subject: "Reading & Pronunciation", maxMarks: 25, obtained: 22, grade: "A" },
      { subject: "Paragraph & Translation", maxMarks: 25, obtained: 22, grade: "A" },
      { subject: "Dictation & Word Building", maxMarks: 25, obtained: 22, grade: "A" },
    ],
  },
  {
    id: "res-104",
    rollNo: "SIE-2026-104",
    studentName: "Priya Sengupta",
    batch: "Spoken English · Level 4",
    examTitle: "Spoken Fluency & Stage Assessment",
    examType: "Spoken",
    session: "2026–27",
    publishedDate: "20 Nov 2026",
    percentage: 92,
    grade: "A+ (Fluent)",
    rankOrRemark: "Best Stage Speaker",
    subjects: [
      { subject: "Extempore & Stage Delivery", maxMarks: 25, obtained: 24, grade: "A+" },
      { subject: "Role-Play & Dialogue", maxMarks: 25, obtained: 23, grade: "A+" },
      { subject: "Pronunciation & Intonation", maxMarks: 25, obtained: 22, grade: "A" },
      { subject: "Listening & Quick Response", maxMarks: 25, obtained: 23, grade: "A+" },
    ],
  },
  {
    id: "res-105",
    rollNo: "SIE-2026-105",
    studentName: "Arjun Paul",
    batch: "Class 8 · English Medium",
    examTitle: "Annual Pre-Board Assessment",
    examType: "Academic",
    session: "2026–27",
    publishedDate: "18 Nov 2026",
    percentage: 86,
    grade: "A (First Class)",
    rankOrRemark: "Consistent Performer",
    subjects: [
      { subject: "Reading Comprehension", maxMarks: 25, obtained: 22, grade: "A" },
      { subject: "Grammar & Transformation", maxMarks: 25, obtained: 21, grade: "A" },
      { subject: "Essay & Letter Writing", maxMarks: 25, obtained: 22, grade: "A" },
      { subject: "Oral & Classwork", maxMarks: 25, obtained: 21, grade: "A" },
    ],
  },
];
