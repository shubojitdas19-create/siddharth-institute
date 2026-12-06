export type BlogCategoryId =
  | "all"
  | "grammar-tricks"
  | "writing-craft"
  | "vocabulary"
  | "spoken-fluency";

export interface StudyBlogPost {
  id: string;
  title: string;
  category: Exclude<BlogCategoryId, "all">;
  categoryLabel: string;
  targetClass: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  trickTitle: string;
  trickFormula: string;
  commonMistake?: string;
  correctForm?: string;
  keyPoints: string[];
  practicePrompt?: string;
  practiceAnswer?: string;
}

export interface StudentDoubt {
  id: string;
  studentName: string;
  studentClass: string;
  topic: string;
  question: string;
  askedAt: string;
  principalReply?: string;
  repliedAt?: string;
}

export const BLOG_CATEGORIES: { id: BlogCategoryId; label: string }[] = [
  { id: "all", label: "All Articles" },
  { id: "grammar-tricks", label: "Grammar Tricks" },
  { id: "writing-craft", label: "Board Writing" },
  { id: "vocabulary", label: "Vocabulary & Idioms" },
  { id: "spoken-fluency", label: "Spoken Fluency" },
];

export const STUDY_BLOG_POSTS: StudyBlogPost[] = [
  {
    id: "post-present-perfect-trick",
    title: "The 5-Second Time Marker Trick: Present Perfect vs. Simple Past",
    category: "grammar-tricks",
    categoryLabel: "Grammar Tricks",
    targetClass: "Classes 6–10 · Board Essential",
    publishedAt: "04 Dec 2026",
    readTime: "3 min read",
    excerpt:
      "Stop losing marks on tense fill-in-the-blanks. One simple check for finished past time words solves 90% of board questions.",
    trickTitle: "Siddhartha Sir's Golden Rule",
    trickFormula:
      "If you see a finished time word (yesterday, ago, last week, in 2022) → NEVER use have/has + V3. Always use Simple Past (V2).",
    commonMistake: "I have submitted my assignment yesterday.",
    correctForm: "I submitted my assignment yesterday.",
    keyPoints: [
      "Use Simple Past (V2) whenever the exact past time is stated.",
      "Use Present Perfect (have/has + V3) when the result matters now and no finished time is mentioned.",
      "Watch out for hidden time markers like 'two months ago' or 'last Sunday'.",
    ],
    practicePrompt: "Fix this sentence: 'She has visited Kolkata two months ago.'",
    practiceAnswer: "She visited Kolkata two months ago.",
  },
  {
    id: "post-modal-passive-trick",
    title: "Never Forget 'BE': Easy Formula for Modal Passive Voice",
    category: "grammar-tricks",
    categoryLabel: "Grammar Tricks",
    targetClass: "Classes 7–11 · Transformation",
    publishedAt: "01 Dec 2026",
    readTime: "3 min read",
    excerpt:
      "Students frequently drop 'be' when changing can, should, must, or may into passive voice. Here is the exact 4-part formula.",
    trickTitle: "4-Part Passive Formula",
    trickFormula: "Object + Modal (can / should / must / may) + be + V3 (+ by Subject)",
    commonMistake: "Regular practice must done to build fluency.",
    correctForm: "Regular practice must be done to build fluency.",
    keyPoints: [
      "Identify the object first and bring it to the front.",
      "Keep the exact modal verb unchanged (should stays should).",
      "Always insert 'be' right before the third form of the verb (V3).",
    ],
    practicePrompt: "Change into passive: 'Students should revise grammar rules daily.'",
    practiceAnswer: "Grammar rules should be revised daily by students.",
  },
  {
    id: "post-subject-verb-neither",
    title: "Why 'Neither of the Boys' Always Takes a Singular Verb",
    category: "grammar-tricks",
    categoryLabel: "Grammar Tricks",
    targetClass: "Classes 8–12 · High Frequency",
    publishedAt: "27 Nov 2026",
    readTime: "2 min read",
    excerpt:
      "Don't get fooled by the plural noun right before the verb. Learn how to spot the real grammatical subject in seconds.",
    trickTitle: "Look Before 'OF' Trick",
    trickFormula:
      "Each / Every / Either of / Neither of + Plural Noun → ALWAYS Singular Verb (is, was, has).",
    commonMistake: "Neither of the two essays were completed on time.",
    correctForm: "Neither of the two essays was completed on time.",
    keyPoints: [
      "Ignore the plural noun after 'of' when choosing the verb.",
      "'Neither' means 'not even one', so the subject is singular.",
      "Same rule applies to 'Each of the students has...' and 'One of my friends is...'.",
    ],
    practicePrompt:
      "Choose the right verb: 'Each of the students (has / have) received a report.'",
    practiceAnswer: "Each of the students has received a report.",
  },
  {
    id: "post-formal-letter-blueprint",
    title: "Full-Marks Formal Letter Blueprint for Classes 9–12",
    category: "writing-craft",
    categoryLabel: "Board Writing",
    targetClass: "Classes 9–12 · Madhyamik & HS",
    publishedAt: "22 Nov 2026",
    readTime: "4 min read",
    excerpt:
      "Examiners award format marks in the first 10 seconds. Use this clean 3-paragraph structure for Editorial and Official letters.",
    trickTitle: "3-Paragraph Body Blueprint",
    trickFormula:
      "Para 1: Purpose ('Through the columns of your esteemed daily...') → Para 2: 2–3 Specific Causes/Effects → Para 3: Clear Action Request",
    keyPoints: [
      "Keep your Subject line crisp (5 to 7 words maximum) and underline it neatly.",
      "Stick to 120–150 words so your letter stays sharp and error-free.",
      "End with 'Yours faithfully,' or 'Yours sincerely,' matching the salutation.",
    ],
    practicePrompt:
      "Sample Opening Line: 'Through the columns of your esteemed daily, I wish to draw the kind attention of the concerned authorities to...'",
    practiceAnswer:
      "Memorize this opening line cleanly—it works for almost any Editorial Letter topic in board exams.",
  },
  {
    id: "post-idioms-writing-upgrade",
    title: "5 High-Impact Idioms That Upgrade Your Essays & Speeches",
    category: "vocabulary",
    categoryLabel: "Vocabulary & Idioms",
    targetClass: "All Batches · Spoken & Writing",
    publishedAt: "18 Nov 2026",
    readTime: "3 min read",
    excerpt:
      "Replacing plain words with natural idioms makes your compositions and speeches stand out immediately.",
    trickTitle: "Quality Over Quantity",
    trickFormula:
      "Use at most 1 or 2 natural idioms per essay—never force them where they don't fit.",
    keyPoints: [
      "Leave no stone unturned — Try every possible way ('She left no stone unturned to top her board exam.')",
      "A blessing in disguise — Something bad at first that brings good later.",
      "Burn the midnight oil — Study or work late into the night.",
      "Hit the nail on the head — Say or identify the exact truth.",
      "In the long run — Over a long period of time ('Daily reading pays off in the long run.')",
    ],
  },
  {
    id: "post-60-second-spoken-mirror",
    title: "The 60-Second Topic Talk: Break Stage Hesitation at Home",
    category: "spoken-fluency",
    categoryLabel: "Spoken Fluency",
    targetClass: "Levels 1–5 · Spoken English",
    publishedAt: "14 Nov 2026",
    readTime: "3 min read",
    excerpt:
      "You don't need a partner to practice speaking daily. Follow our Falakata classroom 3-step method for just 60 seconds a day.",
    trickTitle: "Point → Reason → Example",
    trickFormula:
      "15s: State your main point → 30s: Give 1 clear reason → 15s: Share 1 real-life example.",
    keyPoints: [
      "Never memorize a speech word-for-word—think in 3 simple bullet ideas.",
      "If you forget a big word, use a simpler English word instead of switching languages.",
      "Practice aloud in front of a mirror for 60 seconds every evening.",
    ],
  },
];

export const INITIAL_STUDENT_DOUBTS: StudentDoubt[] = [
  {
    id: "doubt-1",
    studentName: "Ananya Roy",
    studentClass: "Class 10 · English Medium",
    topic: "Grammar Tricks",
    question:
      "Sir, when we change 'He said, \"The sun rises in the east.\"' into Indirect Speech, why don't we change 'rises' to 'rose'?",
    askedAt: "2 days ago",
    principalReply:
      "Great question, Ananya! Because 'The sun rises in the east' is a universal truth (always true even today), the tense inside the quotation never shifts to past. So it remains: He said that the sun rises in the east.",
    repliedAt: "1 day ago",
  },
  {
    id: "doubt-2",
    studentName: "Rohan Das",
    studentClass: "Class 11 · Semester 2",
    topic: "Board Writing",
    question:
      "Sir, in a Notice Writing question, should we always draw a box around the notice, and how many words should the body be?",
    askedAt: "4 days ago",
    principalReply:
      "Yes, Rohan—always draw a neat rectangular box using a pencil and ruler! Keep the body strictly around 50 words, covering Date, Time, Venue, and Who can participate.",
    repliedAt: "3 days ago",
  },
  {
    id: "doubt-3",
    studentName: "Sneha Paul",
    studentClass: "Spoken Level 3",
    topic: "Spoken Fluency",
    question:
      "Sir, I understand English grammar well, but my mind goes blank when someone asks me a question suddenly in English. How should I start?",
    askedAt: "5 days ago",
    principalReply:
      "Start with a 2-second 'thinking bridge' like 'That's an interesting question...' or 'In my opinion...'. It gives your brain time to form the first sentence without panic. Practice our 60-Second Topic Talk daily!",
    repliedAt: "4 days ago",
  },
];
