import { assetUrl } from "./institute";

export type GalleryCategory = "classrooms" | "awards" | "activities" | "videos";

export interface GalleryItem {
  id: string;
  type: "photo" | "video";
  category: GalleryCategory;
  title: string;
  caption: string;
  src: string;
  poster?: string;
  orientation: "landscape" | "portrait";
  featured?: boolean;
  dateLabel?: string;
}

export const GALLERY_CATEGORIES: { id: "all" | GalleryCategory; label: string }[] = [
  { id: "all", label: "All Media" },
  { id: "classrooms", label: "Classrooms" },
  { id: "awards", label: "Award Ceremonies" },
  { id: "activities", label: "Student Activities" },
  { id: "videos", label: "Videos" },
];

/**
 * Complete catalog of all 22 real photographs and 2 classroom videos inside public/photos/.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  // Featured Classroom & Learning Moments
  {
    id: "photo-classroom-mentor",
    type: "photo",
    category: "classrooms",
    title: "Interactive Offline Classroom Session",
    caption:
      "Centre Head Siddhartha Bhuimali with attentive uniformed students during a morning Advance English batch at Subhash Pally, Falakata.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.05.webp"),
    orientation: "landscape",
    featured: true,
    dateLabel: "Falakata Classroom",
  },
  {
    id: "photo-spoken-reading-board",
    type: "photo",
    category: "classrooms",
    title: "Spoken English — Reading & Comprehension Class",
    caption:
      "Students in institute polo uniforms actively following a structured Spoken English reading passage written on the whiteboard.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.10.webp"),
    orientation: "landscape",
    featured: true,
    dateLabel: "Spoken Class",
  },
  {
    id: "photo-writing-practice",
    type: "photo",
    category: "classrooms",
    title: "Focused Notebook Writing & Grammar Drill",
    caption:
      "Students deeply engaged in guided grammar and written composition exercises under personal classroom supervision.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.09 (1).webp"),
    orientation: "landscape",
    featured: true,
    dateLabel: "Classroom Practice",
  },
  {
    id: "photo-primary-uniform-group",
    type: "photo",
    category: "activities",
    title: "Primary Batch Scholars in Institute Uniform",
    caption:
      "Young learners proudly wearing Siddhartha Institute uniforms beneath portraits of Tagore, Vidyasagar, Dr. A.P.J. Abdul Kalam, and Swami Vivekananda.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.00.webp"),
    orientation: "portrait",
    featured: true,
    dateLabel: "Primary Wing",
  },

  // Award Ceremony Highlights
  {
    id: "photo-award-sir-winners",
    type: "photo",
    category: "awards",
    title: "Siddhartha Sir with Trophy & Medal Winners",
    caption:
      "Beaming young achievers holding up their golden trophies and merit medals alongside Centre Head Siddhartha Bhuimali on stage.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.18.webp"),
    orientation: "landscape",
    featured: true,
    dateLabel: "Award Ceremony",
  },
  {
    id: "photo-award-grand-group",
    type: "photo",
    category: "awards",
    title: "Annual Achievement Award Ceremony — Group Honour",
    caption:
      "Our full cohort of prize-winning students and mentors gathered on stage during the Annual Achievement Award Giving Ceremony.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.18 (2).webp"),
    orientation: "landscape",
    featured: true,
    dateLabel: "Award Ceremony",
  },
  {
    id: "photo-director-stage-speech",
    type: "photo",
    category: "awards",
    title: "Director's Address at the Annual Ceremony",
    caption:
      "Siddhartha Bhuimali addressing students, parents, and dignitaries on stage under the institute motto 'Your Total English Solution'.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.19.webp"),
    orientation: "landscape",
    featured: true,
    dateLabel: "Director's Address",
  },
  {
    id: "photo-award-trophy-young-girl",
    type: "photo",
    category: "awards",
    title: "Cultural & Academic Excellence Trophy",
    caption:
      "Distinguished guest felicitating a young student with an Achievement Award trophy on stage.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.18 (1).webp"),
    orientation: "portrait",
    dateLabel: "Award Ceremony",
  },
  {
    id: "photo-award-trophy-stage-2",
    type: "photo",
    category: "awards",
    title: "Stage Felicitations for Outstanding Progress",
    caption:
      "Student receiving her merit trophy for consistent performance in English and cultural presentation.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.19 (1).webp"),
    orientation: "landscape",
    dateLabel: "Award Ceremony",
  },
  {
    id: "photo-award-senior-student-1",
    type: "photo",
    category: "awards",
    title: "Secondary Wing Academic Honour",
    caption:
      "Honouring a dedicated Secondary Wing student for high marks and disciplined classroom attendance.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.20 (1).webp"),
    orientation: "landscape",
    dateLabel: "Award Ceremony",
  },
  {
    id: "photo-award-senior-student-2",
    type: "photo",
    category: "awards",
    title: "Merit Recognition on Stage",
    caption:
      "Award presentation celebrating academic distinction in Advance English composition and comprehension.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.20 (2).webp"),
    orientation: "landscape",
    featured: true,
    dateLabel: "Award Ceremony",
  },
  {
    id: "photo-award-primary-boy",
    type: "photo",
    category: "awards",
    title: "Junior Achiever Trophy Presentation",
    caption:
      "Proud young scholar receiving his golden achievement trophy from the chief guest on stage.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.20.webp"),
    orientation: "landscape",
    dateLabel: "Award Ceremony",
  },
  {
    id: "photo-award-senior-student-3",
    type: "photo",
    category: "awards",
    title: "Excellence Award for Consistent Growth",
    caption:
      "Student receiving recognition for outstanding progress across periodic grammar and writing assessments.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.21.webp"),
    orientation: "landscape",
    dateLabel: "Award Ceremony",
  },
  {
    id: "photo-award-outdoor-group",
    type: "photo",
    category: "awards",
    title: "Trophy Winners Group Photo",
    caption:
      "Smiling batch toppers standing proudly with their achievement trophies outside the campus.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.28.webp"),
    orientation: "landscape",
    featured: true,
    dateLabel: "Achievers",
  },
  {
    id: "photo-award-girl-trophy",
    type: "photo",
    category: "awards",
    title: "Celebrating Young Talent on Stage",
    caption:
      "Primary scholar honoured with a golden trophy during the annual achievement celebration.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.29 (1).webp"),
    orientation: "landscape",
    dateLabel: "Award Ceremony",
  },
  {
    id: "photo-award-vidyasagar-first-prize",
    type: "photo",
    category: "awards",
    title: "First Prize Winner — Vidyasagar Tribute Day",
    caption:
      "Young student holding his 1st Prize trophy beside a floral tribute to Ishwar Chandra Vidyasagar.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.29.webp"),
    orientation: "portrait",
    dateLabel: "1st Prize",
  },
  {
    id: "photo-award-medal-boy",
    type: "photo",
    category: "awards",
    title: "Gold Medal Honour on Stage",
    caption:
      "Student felicitated with an institute merit medal during the Achievement Award Giving Ceremony.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.30.webp"),
    orientation: "landscape",
    dateLabel: "Medal Honour",
  },
  {
    id: "photo-award-stage-portrait-alt",
    type: "photo",
    category: "awards",
    title: "Achievement Award Stage Highlight",
    caption:
      "Dignitaries applauding our young performer as she receives her trophy on stage.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.29 (2).webp"),
    orientation: "portrait",
    dateLabel: "Award Ceremony",
  },
  {
    id: "photo-award-stage-moment-alt",
    type: "photo",
    category: "awards",
    title: "Ceremony Felicitations — Honouring Dedication",
    caption:
      "Celebrating disciplined learners in front of parents and teachers at the annual ceremony.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.30 (1).webp"),
    orientation: "landscape",
    dateLabel: "Award Ceremony",
  },

  // Student Activities & Campus Culture
  {
    id: "photo-campus-assembly",
    type: "photo",
    category: "activities",
    title: "Campus Courtyard Assembly — Subhash Pally",
    caption:
      "Students lined up outside the Subhash Pally (1st Lane), Falakata campus during a commemorative cultural tribute.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.09.webp"),
    orientation: "portrait",
    dateLabel: "Subhash Pally Campus",
  },
  {
    id: "photo-spoken-kids-banner",
    type: "photo",
    category: "activities",
    title: "Spoken English for Kids — Core Activities",
    caption:
      "Institute programme showcase highlighting Role-Play, Story Telling, Speech Delivery, and Word Building for young learners.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.30 (2).webp"),
    orientation: "portrait",
    dateLabel: "Spoken English",
  },
  {
    id: "photo-teacher-profile-card",
    type: "photo",
    category: "activities",
    title: "Centre Head Profile — Siddhartha Bhuimali",
    caption:
      "Official educator profile summarizing 14 years of English teaching experience, qualifications, and classroom philosophy.",
    src: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.06.webp"),
    orientation: "portrait",
    dateLabel: "Faculty Profile",
  },

  // Real Classroom Videos (.mp4)
  {
    id: "video-classroom-growth-reel",
    type: "video",
    category: "videos",
    title: "Inside Our Classroom: Daily Growth & Discipline",
    caption:
      "A glimpse into our lively offline English batches in Falakata—uniformed students focused on writing, comprehension, and steady daily progress.",
    src: assetUrl("/photos/WhatsApp Video 2026-12-06 at 07.43.05.mp4"),
    poster: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.05.webp"),
    orientation: "portrait",
    featured: true,
    dateLabel: "Classroom Reel",
  },
  {
    id: "video-classroom-live-session",
    type: "video",
    category: "videos",
    title: "Live Offline Session — Subhash Pally Campus",
    caption:
      "Full classroom walk-through showcasing attentive batches working through guided Advance English notebooks with whiteboard instruction.",
    src: assetUrl("/photos/WhatsApp Video 2026-12-06 at 07.43.06.mp4"),
    poster: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.10.webp"),
    orientation: "portrait",
    featured: true,
    dateLabel: "Live Session",
  },
];

export const HERO_PHOTOS = [
  GALLERY_ITEMS[4], // DSLR-sharp Award Ceremony: Siddhartha Sir with trophy & medal winners (07.43.18.jpeg)
  GALLERY_ITEMS[1], // Crisp Spoken English reading whiteboard classroom in uniforms (07.43.10.jpeg)
  GALLERY_ITEMS[5], // DSLR-sharp Full cohort Honour Roll group on stage (07.43.18 (2).jpeg)
  GALLERY_ITEMS[6], // DSLR-sharp Founder Siddhartha Bhuimali on stage: "Your Total English Solution" (07.43.19.jpeg)
];

export const HOMEPAGE_GALLERY_PREVIEW = [
  GALLERY_ITEMS[0],
  GALLERY_ITEMS[1],
  GALLERY_ITEMS[2],
  GALLERY_ITEMS[5],
  GALLERY_ITEMS[3],
];

export const FEATURED_VIDEO = GALLERY_ITEMS.find((item) => item.id === "video-classroom-live-session")!;
