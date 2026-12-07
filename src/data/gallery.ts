import { assetUrl } from "./institute";

export type GalleryCategory =
  | "classrooms"
  | "awards"
  | "olympiad"
  | "activities"
  | "videos";

export type ShowcaseCollectionId =
  | "phonic-fun"
  | "reading-skills"
  | "weekly-grammar"
  | "csc-olympiad";

export interface GalleryItem {
  id: string;
  type: "photo" | "video";
  category: GalleryCategory;
  collection?: ShowcaseCollectionId;
  driveFileId?: string;
  title: string;
  thumbnailHook?: string;
  caption: string;
  src: string;
  poster?: string;
  orientation: "landscape" | "portrait";
  featured?: boolean;
  dateLabel?: string;
}

export interface ShowcaseCollectionMeta {
  id: ShowcaseCollectionId;
  shortLabel: string;
  title: string;
  eyebrow: string;
  description: string;
  highlightBadge: string;
  mediaKind: "video" | "photo";
}

export function getDrivePreviewUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${fileId}/preview`;
}

export function getDriveViewUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${fileId}/view?usp=sharing`;
}

export const SHOWCASE_COLLECTIONS: ShowcaseCollectionMeta[] = [
  {
    id: "phonic-fun",
    shortLabel: "Phonic Fun",
    title: "Phonic Fun Batch — Basic Spoken Class",
    eyebrow: "Level 1 Foundation",
    description:
      "Young learners building clear pronunciation, sound recognition, and fearless early speaking habits inside our offline classroom.",
    highlightBadge: "Spoken Foundation",
    mediaKind: "video",
  },
  {
    id: "reading-skills",
    shortLabel: "Reading Skills",
    title: "Guided Reading Skills Practice",
    eyebrow: "Fluency & Articulation",
    description:
      "Individual students reading aloud with confidence, clarity, and expression under direct teacher feedback.",
    highlightBadge: "Live Classroom Reading",
    mediaKind: "video",
  },
  {
    id: "weekly-grammar",
    shortLabel: "Grammar Test",
    title: "Weekly Offline Grammar Tests",
    eyebrow: "Academic Discipline",
    description:
      "Regular, supervised written grammar evaluations that build exam readiness and measurable weekly progress.",
    highlightBadge: "Weekly Evaluation",
    mediaKind: "video",
  },
  {
    id: "csc-olympiad",
    shortLabel: "CSC Olympiad",
    title: "CSC Olympiad International Exam",
    eyebrow: "International Exposure",
    description:
      "Our students appearing in the CSC Olympiad International digital examination right at the Falakata centre.",
    highlightBadge: "International Exam",
    mediaKind: "photo",
  },
];

export const GALLERY_CATEGORIES: { id: "all" | GalleryCategory; label: string }[] = [
  { id: "all", label: "All Media" },
  { id: "olympiad", label: "CSC Olympiad" },
  { id: "classrooms", label: "Classrooms" },
  { id: "awards", label: "Award Ceremonies" },
  { id: "activities", label: "Student Activities" },
  { id: "videos", label: "All Videos" },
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
    thumbnailHook: "Daily Classroom Discipline & Writing",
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
    thumbnailHook: "Live Offline Advance English Batch",
    caption:
      "Full classroom walk-through showcasing attentive batches working through guided Advance English notebooks with whiteboard instruction.",
    src: assetUrl("/photos/WhatsApp Video 2026-12-06 at 07.43.06.mp4"),
    poster: assetUrl("/photos/WhatsApp Image 2026-12-06 at 07.43.10.webp"),
    orientation: "portrait",
    featured: true,
    dateLabel: "Live Session",
  },

  // CSC Olympiad International Exam (6 local optimized photos)
  {
    id: "photo-olympiad-1",
    type: "photo",
    category: "olympiad",
    collection: "csc-olympiad",
    title: "CSC Olympiad International Exam — Session 1",
    caption:
      "Student appearing in the CSC Olympiad International digital examination on laptop at our Subhash Pally, Falakata centre.",
    src: assetUrl("/photos/olympiad/olympiad-1.jpg"),
    orientation: "portrait",
    featured: true,
    dateLabel: "CSC Olympiad",
  },
  {
    id: "photo-olympiad-2",
    type: "photo",
    category: "olympiad",
    collection: "csc-olympiad",
    title: "CSC Olympiad International Exam — Session 2",
    caption:
      "Focused student completing the online CSC Olympiad International assessment at the institute desk (Nov 2026).",
    src: assetUrl("/photos/olympiad/olympiad-2.jpg"),
    orientation: "portrait",
    featured: true,
    dateLabel: "CSC Olympiad",
  },
  {
    id: "photo-olympiad-3",
    type: "photo",
    category: "olympiad",
    collection: "csc-olympiad",
    title: "CSC Olympiad International Exam — Session 3",
    caption:
      "Learner seated with exam papers and laptop during the CSC Olympiad International examination.",
    src: assetUrl("/photos/olympiad/olympiad-3.jpg"),
    orientation: "portrait",
    dateLabel: "CSC Olympiad",
  },
  {
    id: "photo-olympiad-4",
    type: "photo",
    category: "olympiad",
    collection: "csc-olympiad",
    title: "CSC Olympiad International Exam — Session 4",
    caption:
      "Student participating in the CSC Olympiad International exam under supervision at our Falakata classroom.",
    src: assetUrl("/photos/olympiad/olympiad-4.jpg"),
    orientation: "portrait",
    dateLabel: "CSC Olympiad",
  },
  {
    id: "photo-olympiad-5",
    type: "photo",
    category: "olympiad",
    collection: "csc-olympiad",
    title: "CSC Olympiad International Exam — Session 5",
    caption:
      "Concentrated student answering CSC Olympiad International questions at the Falakata exam desk.",
    src: assetUrl("/photos/olympiad/olympiad-5.jpg"),
    orientation: "portrait",
    dateLabel: "CSC Olympiad",
  },
  {
    id: "photo-olympiad-6",
    type: "photo",
    category: "olympiad",
    collection: "csc-olympiad",
    title: "CSC Olympiad International Exam — Session 6",
    caption:
      "Student taking part in the CSC Olympiad International digital test alongside framed institute credentials.",
    src: assetUrl("/photos/olympiad/olympiad-6.jpg"),
    orientation: "portrait",
    dateLabel: "CSC Olympiad",
  },

  // Phonic Fun Batch — Basic Spoken Class (2 Drive-hosted videos)
  {
    id: "video-phonic-fun-1",
    type: "video",
    category: "videos",
    collection: "phonic-fun",
    driveFileId: "1wg1Dgmvys87f85LFz1sCKRjASnTMtwaJ",
    title: "Phonic Fun Batch — Basic Spoken Session 1",
    thumbnailHook: "Phonics & First Spoken Steps",
    caption:
      "Young students practicing foundational phonics, pronunciation, and basic spoken English with Siddhartha Sir.",
    src: getDrivePreviewUrl("1wg1Dgmvys87f85LFz1sCKRjASnTMtwaJ"),
    poster: assetUrl("/photos/posters/phonic-1.jpg"),
    orientation: "portrait",
    featured: true,
    dateLabel: "Phonic Fun",
  },
  {
    id: "video-phonic-fun-2",
    type: "video",
    category: "videos",
    collection: "phonic-fun",
    driveFileId: "1cUJymfLWp3yehTb5R2MHop-a8lsQ7QQV",
    title: "Phonic Fun Batch — Interactive Speaking Drill",
    thumbnailHook: "Young Learners Speaking Aloud",
    caption:
      "Early-stage learners responding aloud in our Level 1 Phonic Fun Family spoken English classroom.",
    src: getDrivePreviewUrl("1cUJymfLWp3yehTb5R2MHop-a8lsQ7QQV"),
    poster: assetUrl("/photos/posters/phonic-2.jpg"),
    orientation: "portrait",
    dateLabel: "Phonic Fun",
  },

  // Reading Skills Practice (4 Drive-hosted videos)
  {
    id: "video-reading-skills-1",
    type: "video",
    category: "videos",
    collection: "reading-skills",
    driveFileId: "1hU_jjdDXqNu1LS7zuwCBZx90BS0PRcFF",
    title: "Reading Skills — Guided Pronunciation & Pace",
    thumbnailHook: "Clear Pronunciation & Reading Pace",
    caption:
      "Uniformed student practicing clear English reading aloud with proper pauses and intonation.",
    src: getDrivePreviewUrl("1hU_jjdDXqNu1LS7zuwCBZx90BS0PRcFF"),
    poster: assetUrl("/photos/posters/reading-1.jpg"),
    orientation: "portrait",
    featured: true,
    dateLabel: "Reading Skills",
  },
  {
    id: "video-reading-skills-2",
    type: "video",
    category: "videos",
    collection: "reading-skills",
    driveFileId: "1pIQdS0v-WckkYDBA2bp9v2Eumf7V5J_s",
    title: "Reading Skills — Confident Aloud Reading",
    thumbnailHook: "Building Fearless Reading Fluency",
    caption:
      "Young learner demonstrating steady fluency and word clarity during a classroom reading session.",
    src: getDrivePreviewUrl("1pIQdS0v-WckkYDBA2bp9v2Eumf7V5J_s"),
    poster: assetUrl("/photos/posters/reading-2.jpg"),
    orientation: "portrait",
    dateLabel: "Reading Skills",
  },
  {
    id: "video-reading-skills-3",
    type: "video",
    category: "videos",
    collection: "reading-skills",
    driveFileId: "1B7do1HvtD0wa6FWXJHD9DNByAOh5V9Jc",
    title: "Reading Skills — Expressive Text Reading",
    thumbnailHook: "Expressive Prose Reading in Class",
    caption:
      "Student reading English prose passages aloud in front of the class to build stage confidence.",
    src: getDrivePreviewUrl("1B7do1HvtD0wa6FWXJHD9DNByAOh5V9Jc"),
    poster: assetUrl("/photos/posters/reading-3.jpg"),
    orientation: "portrait",
    dateLabel: "Reading Skills",
  },
  {
    id: "video-reading-skills-4",
    type: "video",
    category: "videos",
    collection: "reading-skills",
    driveFileId: "1JIDVLjgbG9esXmJCoOzsCwWveZclUDkz",
    title: "Reading Skills — Comprehension & Fluency Check",
    thumbnailHook: "1-on-1 Reading Fluency Assessment",
    caption:
      "Individual reading assessment ensuring every student reads accurately without hesitation.",
    src: getDrivePreviewUrl("1JIDVLjgbG9esXmJCoOzsCwWveZclUDkz"),
    poster: assetUrl("/photos/posters/reading-4.jpg"),
    orientation: "portrait",
    dateLabel: "Reading Skills",
  },

  // Weekly Grammar Test (4 Drive-hosted videos)
  {
    id: "video-weekly-grammar-1",
    type: "video",
    category: "videos",
    collection: "weekly-grammar",
    driveFileId: "1gV-4otAXcVr1UJN-d4pm9c8HpNHBYGki",
    title: "Weekly Grammar Test — Focused Writing Hour",
    thumbnailHook: "Weekly Offline Grammar Test",
    caption:
      "Students seated at classroom desks solving their weekly offline grammar evaluation sheets.",
    src: getDrivePreviewUrl("1gV-4otAXcVr1UJN-d4pm9c8HpNHBYGki"),
    poster: assetUrl("/photos/posters/grammar-1.jpg"),
    orientation: "landscape",
    featured: true,
    dateLabel: "Grammar Test",
  },
  {
    id: "video-weekly-grammar-2",
    type: "video",
    category: "videos",
    collection: "weekly-grammar",
    driveFileId: "1en3vvKDCE-FeJxDO8zdpb30RORDsbjwB",
    title: "Weekly Grammar Test — Supervised Batch Assessment",
    thumbnailHook: "Supervised Grammar Evaluation",
    caption:
      "Disciplined offline classroom environment during weekly tense, voice, and syntax testing.",
    src: getDrivePreviewUrl("1en3vvKDCE-FeJxDO8zdpb30RORDsbjwB"),
    poster: assetUrl("/photos/posters/grammar-2.jpg"),
    orientation: "landscape",
    dateLabel: "Grammar Test",
  },
  {
    id: "video-weekly-grammar-3",
    type: "video",
    category: "videos",
    collection: "weekly-grammar",
    driveFileId: "1Le8XH-74pMTjp1qQm4DEo1FXSvhPL8pH",
    title: "Weekly Grammar Test — Full Classroom View",
    thumbnailHook: "Full Batch Grammar Examination",
    caption:
      "Full batch quietly writing their weekly grammar test under direct supervision in Subhash Pally.",
    src: getDrivePreviewUrl("1Le8XH-74pMTjp1qQm4DEo1FXSvhPL8pH"),
    poster: assetUrl("/photos/posters/grammar-3.jpg"),
    orientation: "landscape",
    dateLabel: "Grammar Test",
  },
  {
    id: "video-weekly-grammar-4",
    type: "video",
    category: "videos",
    collection: "weekly-grammar",
    driveFileId: "1DqAJGcqBsiicqQT148iqMIyoDeiVFVfu",
    title: "Weekly Grammar Test — Individual Answer Practice",
    thumbnailHook: "Timed Grammar Rules Practice",
    caption:
      "Students applying classroom grammar rules in timed weekly written tests.",
    src: getDrivePreviewUrl("1DqAJGcqBsiicqQT148iqMIyoDeiVFVfu"),
    poster: assetUrl("/photos/posters/grammar-4.jpg"),
    orientation: "landscape",
    dateLabel: "Grammar Test",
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

export function getShowcaseItems(collectionId: ShowcaseCollectionId): GalleryItem[] {
  return GALLERY_ITEMS.filter((item) => item.collection === collectionId);
}

/**
 * Interleaved stream of photos and videos across all 4 showcase folders
 * so visitors see different classroom moments gliding past one by one.
 */
export const MIXED_CLASSROOM_STREAM: GalleryItem[] = (() => {
  const phonic = getShowcaseItems("phonic-fun");
  const olympiad = getShowcaseItems("csc-olympiad");
  const reading = getShowcaseItems("reading-skills");
  const grammar = getShowcaseItems("weekly-grammar");

  const maxLen = Math.max(
    phonic.length,
    olympiad.length,
    reading.length,
    grammar.length,
  );
  const stream: GalleryItem[] = [];

  for (let i = 0; i < maxLen; i++) {
    if (phonic[i]) stream.push(phonic[i]);
    if (olympiad[i]) stream.push(olympiad[i]);
    if (reading[i]) stream.push(reading[i]);
    if (grammar[i]) stream.push(grammar[i]);
  }
  return stream;
})();
