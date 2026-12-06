export type TrackId = "academic" | "spoken" | "special";

export type AcademicWingId = "primary" | "secondary" | "higher-secondary";

export interface Class11SemesterOption {
  id: string;
  semesterNumber: 1 | 2 | 3 | 4;
  label: string;
  shortLabel: string;
  focus: string;
  highlights: string[];
}

export interface AcademicBatch {
  id: string;
  wing: AcademicWingId;
  className: string;
  medium: string;
  mediumTag: string;
  title: string;
  focus: string;
  highlights: string[];
  isSemesterWise?: boolean;
  semesters?: Class11SemesterOption[];
}

export interface SpokenLevel {
  id: string;
  levelNumber: 1 | 2 | 3 | 4 | 5;
  title: string;
  subtitle: string;
  idealFor: string;
  focus: string;
  activities: string[];
  outcome: string;
}

export interface SpecialSubjectBatch {
  id: string;
  subject: "Mathematics" | "Science";
  title: string;
  tagline: string;
  classesCovered: string;
  focus: string;
  highlights: string[];
}

export interface BatchSelectionPayload {
  track: TrackId;
  batchId: string;
  batchLabel: string;
  semesterId?: string;
}

export const COURSE_TRACKS: {
  id: TrackId;
  label: string;
  shortLabel: string;
  tagline: string;
  description: string;
}[] = [
  {
    id: "academic",
    label: "School Academic Batches",
    shortLabel: "Academic (Classes 1–12)",
    tagline: "Core English-Focused Class-Wise Coaching",
    description:
      "Structured offline English batches organized into Primary, Secondary, and Higher Secondary wings—with separate Class 5 medium tracks and individual Class 11 semester coaching.",
  },
  {
    id: "spoken",
    label: "Spoken English Programmes",
    shortLabel: "Spoken English (5 Levels)",
    tagline: "5-Level Fluency Ladder",
    description:
      "A progressive, activity-driven speaking pathway taking learners from early phonics and everyday conversation to confident stage delivery and advanced articulation.",
  },
  {
    id: "special",
    label: "Special Subject Batches",
    shortLabel: "Special Subjects",
    tagline: "Focused Support Alongside English",
    description:
      "Dedicated offline conceptual batches in Mathematics and Science offered separately for students seeking strong all-round academic fundamentals.",
  },
];

export const ACADEMIC_WINGS: {
  id: AcademicWingId;
  title: string;
  range: string;
  description: string;
}[] = [
  {
    id: "primary",
    title: "Primary Wing",
    range: "Classes 1 – 5",
    description:
      "Building strong English reading habits, neat handwriting, vocabulary, and foundational grammar—with strictly separate Class 5 English Medium and Class 5 Bengali Medium batches.",
  },
  {
    id: "secondary",
    title: "Secondary Wing",
    range: "Classes 6 – 10",
    description:
      "Deepening analytical grammar, textual comprehension, structured writing skills, and confident board examination readiness across school mediums.",
  },
  {
    id: "higher-secondary",
    title: "Higher Secondary Wing",
    range: "Classes 11 – 12",
    description:
      "Precision literary analysis, advanced grammar, and high-scoring composition—featuring dedicated individual batches for Class 11 Semester 1, 2, 3, and 4 alongside Class 12.",
  },
];

export const CLASS_11_SEMESTERS: Class11SemesterOption[] = [
  {
    id: "class-11-sem-1",
    semesterNumber: 1,
    label: "Class 11 — Semester 1",
    shortLabel: "Semester 1",
    focus: "Foundational Higher Secondary prose, poetry comprehension, MCQ precision & core textual grammar.",
    highlights: ["Semester 1 Syllabus Mastery", "Objective & Textual Accuracy", "Weekly Practice Sets"],
  },
  {
    id: "class-11-sem-2",
    semesterNumber: 2,
    label: "Class 11 — Semester 2",
    shortLabel: "Semester 2",
    focus: "Descriptive answer architecture, analytical reading, formal writing formats & grammatical transformation.",
    highlights: ["Structured Long Answers", "Writing Skill Workshops", "Model Semester Tests"],
  },
  {
    id: "class-11-sem-3",
    semesterNumber: 3,
    label: "Class 11 — Semester 3",
    shortLabel: "Semester 3",
    focus: "Advanced literary interpretation, unseen passage speed techniques & high-accuracy grammar drills.",
    highlights: ["Critical Literary Notes", "Unseen Passage Mastery", "Timed Assessment Series"],
  },
  {
    id: "class-11-sem-4",
    semesterNumber: 4,
    label: "Class 11 — Semester 4",
    shortLabel: "Semester 4",
    focus: "Comprehensive final-semester revision, full-length mock examinations & smooth transition to Class 12.",
    highlights: ["Full-Syllabus Mock Tests", "Examiner Scoring Techniques", "Individual Copy Review"],
  },
];

export const ACADEMIC_BATCHES: AcademicBatch[] = [
  // Primary Wing (Classes 1–5)
  {
    id: "class-1-em",
    wing: "primary",
    className: "Class 1",
    medium: "English Medium",
    mediumTag: "English Medium",
    title: "Class 1 — English Medium",
    focus: "Early phonics blending, sight reading, neat sentence formation, and joyful classroom English habits.",
    highlights: ["Phonics & Guided Reading", "Picture Vocabulary", "Handwriting & Spelling"],
  },
  {
    id: "class-2-em",
    wing: "primary",
    className: "Class 2",
    medium: "English Medium",
    mediumTag: "English Medium",
    title: "Class 2 — English Medium",
    focus: "Reading fluency, basic parts of speech, short paragraph building, and attentive listening exercises.",
    highlights: ["Foundational Grammar", "Reading Comprehension", "Daily Word Building"],
  },
  {
    id: "class-3-em",
    wing: "primary",
    className: "Class 3",
    medium: "English Medium",
    mediumTag: "English Medium",
    title: "Class 3 — English Medium",
    focus: "Structured tense introduction, story comprehension, punctuation accuracy, and guided writing tasks.",
    highlights: ["Tense Foundations", "Story & Text Analysis", "Creative Sentence Craft"],
  },
  {
    id: "class-4-em",
    wing: "primary",
    className: "Class 4",
    medium: "English Medium",
    mediumTag: "English Medium",
    title: "Class 4 — English Medium",
    focus: "Strengthening grammar rules, structured paragraphs, letter basics, and clear oral expression.",
    highlights: ["Core Grammar Rules", "Paragraph & Letter Basics", "Weekly Oral Recitation"],
  },
  {
    id: "class-5-em",
    wing: "primary",
    className: "Class 5",
    medium: "English Medium",
    mediumTag: "English Medium Only",
    title: "Class 5 — English Medium",
    focus: "Dedicated English Medium syllabus preparation with advanced comprehension, composition, and analytical grammar.",
    highlights: ["Separate English Medium Batch", "Unseen Passage Skills", "Composition & Grammar Drills"],
  },
  {
    id: "class-5-bm",
    wing: "primary",
    className: "Class 5",
    medium: "Bengali Medium",
    mediumTag: "Bengali Medium Only",
    title: "Class 5 — Bengali Medium",
    focus: "Dedicated Bengali Medium English bridge batch focusing on bilingual clarity, grammar fundamentals, and exam confidence.",
    highlights: ["Separate Bengali Medium Batch", "Bilingual Concept Clarity", "WBBSE Text & Grammar Focus"],
  },

  // Secondary Wing (Classes 6–10)
  {
    id: "class-6-all",
    wing: "secondary",
    className: "Class 6",
    medium: "Bengali & English Medium",
    mediumTag: "Bengali & English Medium",
    title: "Class 6 — Bengali & English Medium",
    focus: "Middle-school transition covering comprehensive grammar architecture, reading depth, and structured writing.",
    highlights: ["Grammar Architecture", "Textual Question Framing", "Writing Skill Foundations"],
  },
  {
    id: "class-7-all",
    wing: "secondary",
    className: "Class 7",
    medium: "All Mediums",
    mediumTag: "All Mediums",
    title: "Class 7 — All Mediums",
    focus: "Mastering voice, narration basics, paragraph structuring, and analytical textbook mastery.",
    highlights: ["Voice & Sentence Synthesis", "Formal & Informal Writing", "Periodic Evaluation"],
  },
  {
    id: "class-8-all",
    wing: "secondary",
    className: "Class 8",
    medium: "All Mediums",
    mediumTag: "All Mediums",
    title: "Class 8 — All Mediums",
    focus: "Pre-board grammar consolidation, clause analysis, unseen reading strategy, and expressive essays.",
    highlights: ["Clauses & Transformation", "Unseen Comprehension Strategy", "Essay & Notice Writing"],
  },
  {
    id: "class-9-all",
    wing: "secondary",
    className: "Class 9",
    medium: "All Mediums",
    mediumTag: "All Mediums",
    title: "Class 9 — All Mediums",
    focus: "Intensive secondary curriculum coaching building Madhyamik / board-level precision in grammar and writing.",
    highlights: ["Board-Pattern Grammar", "Report, Story & Letter Craft", "Full Chapter Assessments"],
  },
  {
    id: "class-10-all",
    wing: "secondary",
    className: "Class 10",
    medium: "All Mediums",
    mediumTag: "All Mediums · Board Year",
    title: "Class 10 — All Mediums",
    focus: "High-scoring board examination preparation with rigorous unseen passages, writing workshops, and mock test papers.",
    highlights: ["Board Exam Mock Series", "Zero-Error Grammar Practice", "Personal Answer Copy Review"],
  },

  // Higher Secondary Wing (Classes 11–12)
  {
    id: "class-11-semesters",
    wing: "higher-secondary",
    className: "Class 11",
    medium: "Semester-Wise (Sem 1 – Sem 4)",
    mediumTag: "4 Individual Semesters",
    title: "Class 11 — Semester-Wise Batches",
    focus: "Individually structured coaching across all four Higher Secondary semesters with dedicated syllabus notes and mock tests.",
    highlights: ["Semester 1, 2, 3 & 4 Individual Batches", "Textual & Grammar Precision", "Semester Exam Simulations"],
    isSemesterWise: true,
    semesters: CLASS_11_SEMESTERS,
  },
  {
    id: "class-12-all",
    wing: "higher-secondary",
    className: "Class 12",
    medium: "All Mediums",
    mediumTag: "All Mediums · HS Final",
    title: "Class 12 — All Mediums",
    focus: "Comprehensive Higher Secondary English mastery covering prose, poetry, drama, advanced grammar, and scoring writing skills.",
    highlights: ["In-Depth Literary Notes", "HS Model Paper Series", "Individual Writing Feedback"],
  },
];

export const SPOKEN_LEVELS: SpokenLevel[] = [
  {
    id: "spoken-level-1",
    levelNumber: 1,
    title: "Phonic Fun Family",
    subtitle: "Sound Mastery & Early Expression",
    idealFor: "Young Learners & Early Readers",
    focus:
      "Builds crisp English pronunciation from day one through letter sounds, phonetic blending, rhythm, and joyful classroom speaking games.",
    activities: ["Phonic Sound Drills", "Picture Story Telling", "Word Building Games"],
    outcome: "Reads unfamiliar words cleanly and speaks basic classroom English without shyness.",
  },
  {
    id: "spoken-level-2",
    levelNumber: 2,
    title: "Basic Spoken English",
    subtitle: "Everyday Confidence & Core Sentences",
    idealFor: "Beginners Overcoming Hesitation",
    focus:
      "Eliminates mother-tongue hesitation by grounding students in daily conversational structures, essential tenses, and polite social expressions.",
    activities: ["Daily Conversation Practice", "Guided Role-Play", "Listening & Response"],
    outcome: "Handles introductions, school interactions, and everyday conversations comfortably.",
  },
  {
    id: "spoken-level-3",
    levelNumber: 3,
    title: "Intermediate Spoken English",
    subtitle: "Natural Flow & Thought Structuring",
    idealFor: "School Students & Growing Speakers",
    focus:
      "Bridges the gap between thinking in one's native language and speaking spontaneously in English with richer vocabulary and natural phrasing.",
    activities: ["Situational Role-Play", "Story Telling & Narration", "Vocabulary Expansion"],
    outcome: "Speaks continuously on familiar topics with clear grammar and steady pronunciation.",
  },
  {
    id: "spoken-level-4",
    levelNumber: 4,
    title: "Upper-Intermediate Spoken English",
    subtitle: "Stage Poise & Persuasive Articulation",
    idealFor: "High Schoolers, College Students & Aspirants",
    focus:
      "Refines voice modulation, idiomatic expression, group discussion readiness, and structured public speaking in front of an audience.",
    activities: ["Speech Delivery", "Group Discussions", "Structured Debate Practice"],
    outcome: "Delivers organized speeches and participates assertively in academic or interview discussions.",
  },
  {
    id: "spoken-level-5",
    levelNumber: 5,
    title: "Advanced Spoken English",
    subtitle: "Executive Fluency & Proficiency Readiness",
    idealFor: "Senior Students, Job Seekers & IELTS/TOEFL Aspirants",
    focus:
      "Polishes nuanced articulation, accent neutrality, spontaneous extempore speaking, and high-level interview or proficiency exam performance.",
    activities: ["Extempore & Stage Speeches", "Mock Interviews & Panels", "IELTS/TOEFL Speaking Drills"],
    outcome: "Communicates effortlessly with precision, authority, and international-standard fluency.",
  },
];

export const SPECIAL_SUBJECT_BATCHES: SpecialSubjectBatch[] = [
  {
    id: "special-mathematics",
    subject: "Mathematics",
    title: "Special Mathematics Batch",
    tagline: "Conceptual Clarity & Problem-Solving Speed",
    classesCovered: "School Academic Support (Offline)",
    focus:
      "A focused, standalone offline Mathematics batch designed to eliminate math anxiety through step-by-step logic, daily practice sheets, and chapter mastery tests.",
    highlights: [
      "Step-by-step concept clarity from fundamentals to exam problems",
      "Regular formula mastery & calculation accuracy drills",
      "Doubt-clearing sessions & chapter-wise written assessments",
      "Ideal companion batch alongside core English coaching",
    ],
  },
  {
    id: "special-science",
    subject: "Science",
    title: "Special Science Batch",
    tagline: "Visual Understanding & Exam-Ready Concepts",
    classesCovered: "School Academic Support (Offline)",
    focus:
      "A dedicated standalone Science batch covering Physics, Chemistry, and Life Science fundamentals with clear diagrams, real-world explanations, and structured answer writing.",
    highlights: [
      "Clear explanation of scientific principles without rote cramming",
      "Diagram-based learning & structured definition practice",
      "Focused preparation for school terminal and board science papers",
      "Regular revision tests with individual guidance",
    ],
  },
];

export interface AdmissionBatchOption {
  id: string;
  label: string;
  group: string;
  track: TrackId;
  semesterId?: string;
}

export function getAdmissionOptionsByTrack(track: TrackId): AdmissionBatchOption[] {
  if (track === "academic") {
    const options: AdmissionBatchOption[] = [];
    for (const batch of ACADEMIC_BATCHES) {
      const wingLabel =
        batch.wing === "primary"
          ? "Primary Wing (Classes 1–5)"
          : batch.wing === "secondary"
          ? "Secondary Wing (Classes 6–10)"
          : "Higher Secondary Wing (Classes 11–12)";

      if (batch.isSemesterWise && batch.semesters) {
        for (const sem of batch.semesters) {
          options.push({
            id: sem.id,
            label: sem.label,
            group: wingLabel,
            track: "academic",
            semesterId: sem.id,
          });
        }
      } else {
        options.push({
          id: batch.id,
          label: batch.title,
          group: wingLabel,
          track: "academic",
        });
      }
    }
    return options;
  }

  if (track === "spoken") {
    return SPOKEN_LEVELS.map((level) => ({
      id: level.id,
      label: `Level ${level.levelNumber}: ${level.title}`,
      group: "5-Level Spoken English Ladder",
      track: "spoken",
    }));
  }

  return SPECIAL_SUBJECT_BATCHES.map((batch) => ({
    id: batch.id,
    label: batch.title,
    group: "Special Subject Batches",
    track: "special",
  }));
}
