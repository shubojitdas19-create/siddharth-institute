export type StudyTabId = "grammar" | "vocabulary" | "writing" | "spoken";

export interface GrammarInsight {
  id: string;
  topic: string;
  level: string;
  ruleSummary: string;
  commonMistake: string;
  correctForm: string;
  explanation: string;
  practicePrompt: string;
  practiceAnswer: string;
}

export interface VocabIdiomCard {
  id: string;
  term: string;
  kind: "Academic Word" | "Everyday Idiom" | "Phrasal Verb";
  pronunciation: string;
  meaning: string;
  exampleSentence: string;
  synonymOrTip: string;
}

export interface BoardWritingTip {
  id: string;
  formatTitle: string;
  examScope: string;
  wordLimit: string;
  structureSteps: string[];
  scoringSecret: string;
  sampleOpening: string;
}

export interface SpokenFluencyDrill {
  id: string;
  drillName: string;
  spokenLevel: string;
  duration: string;
  objective: string;
  steps: string[];
  sampleCue: string;
}

export const STUDY_TABS: { id: StudyTabId; label: string; description: string }[] = [
  {
    id: "grammar",
    label: "Grammar Insights",
    description: "Clear syntax rules, common error fixes, and quick self-check exercises.",
  },
  {
    id: "vocabulary",
    label: "Daily Vocabulary & Idioms",
    description: "Interactive flashcards—tap to reveal real-world meaning and sentence usage.",
  },
  {
    id: "writing",
    label: "Board Writing Tips",
    description: "High-scoring structures for Class 9–12 essays, letters, reports, and notices.",
  },
  {
    id: "spoken",
    label: "Spoken Fluency Drills",
    description: "Practical 5-minute daily speaking exercises modeled on our Falakata classroom.",
  },
];

export const GRAMMAR_INSIGHTS: GrammarInsight[] = [
  {
    id: "grammar-present-perfect-vs-past",
    topic: "Present Perfect vs. Simple Past",
    level: "Classes 6–10 · Board Essential",
    ruleSummary: "Never pair a finished past time marker ('yesterday', 'last week', 'in 2022') with 'have/has + V3'.",
    commonMistake: "I have submitted my assignment yesterday.",
    correctForm: "I submitted my assignment yesterday.",
    explanation:
      "Use Simple Past when the exact time in the past is stated. Use Present Perfect ('I have submitted my assignment') when the action's present result matters more than when it happened.",
    practicePrompt: "Correct this sentence: 'She has visited Kolkata two months ago.'",
    practiceAnswer: "She visited Kolkata two months ago.",
  },
  {
    id: "grammar-subject-verb-collective",
    topic: "Subject-Verb Agreement with 'Either / Neither / Each'",
    level: "Classes 8–12 · High Frequency",
    ruleSummary: "'Each', 'Every', 'Either of', and 'Neither of' always take a singular verb even when followed by a plural noun.",
    commonMistake: "Neither of the two essays were completed on time.",
    correctForm: "Neither of the two essays was completed on time.",
    explanation:
      "The grammatical head of the phrase is 'Neither' (meaning 'not one of the two'), which is singular—so the verb must be 'was', not 'were'.",
    practicePrompt: "Choose the right verb: 'Each of the students (has / have) received a progress report.'",
    practiceAnswer: "Each of the students has received a progress report.",
  },
  {
    id: "grammar-active-passive-modals",
    topic: "Passive Voice with Modal Auxiliaries",
    level: "Classes 7–11 · Transformation",
    ruleSummary: "When converting sentences with can, should, must, or may into Passive Voice, always insert 'be' before the past participle (V3).",
    commonMistake: "Regular practice must done to build fluency.",
    correctForm: "Regular practice must be done to build fluency.",
    explanation:
      "Formula: Object + Modal (can/should/must/may) + be + V3 (+ by Subject). Missing 'be' is the single most common exam deduction in voice change.",
    practicePrompt: "Change into passive: 'Students should revise grammar rules daily.'",
    practiceAnswer: "Grammar rules should be revised daily by students.",
  },
  {
    id: "grammar-conditionals-type-2",
    topic: "Second Conditional for Hypotheticals",
    level: "Classes 9–12 · Advance English",
    ruleSummary: "In formal English, use 'were' (not 'was') in unreal 'If' clauses paired with 'would + base verb'.",
    commonMistake: "If I would know the answer, I will tell you.",
    correctForm: "If I knew the answer, I would tell you.",
    explanation:
      "Keep 'would' out of the 'If' clause. Pattern: If + Simple Past (or 'were'), Subject + would + V1.",
    practicePrompt: "Complete cleanly: 'If she ___ (be) the class monitor, she ___ (organize) a debate.'",
    practiceAnswer: "If she were the class monitor, she would organize a debate.",
  },
  {
    id: "grammar-narration-universal",
    topic: "Indirect Speech & Universal Truths",
    level: "Classes 8–12 · Board & Semester",
    ruleSummary: "Even when the reporting verb is in the past ('said'), universal truths and scientific facts remain in the Simple Present tense.",
    commonMistake: "The teacher said that honesty was the best policy.",
    correctForm: "The teacher said that honesty is the best policy.",
    explanation:
      "Tenses normally shift backward in reported speech, but unchanging truths, proverbs, and scientific laws keep their present tense form.",
    practicePrompt: "Convert to indirect speech: Siddhartha Sir said, 'Reading sharpens critical thinking.'",
    practiceAnswer: "Siddhartha Sir said that reading sharpens critical thinking.",
  },
];

export const VOCAB_IDIOM_CARDS: VocabIdiomCard[] = [
  {
    id: "vocab-articulate",
    term: "Articulate",
    kind: "Academic Word",
    pronunciation: "/ɑːˈtɪk.jʊ.lət/",
    meaning: "Able to express ideas and feelings clearly, effectively, and smoothly in speech or writing.",
    exampleSentence: "After six months of stage practice, Riya became a remarkably articulate speaker.",
    synonymOrTip: "Synonyms: eloquent, fluent, lucid",
  },
  {
    id: "vocab-meticulous",
    term: "Meticulous",
    kind: "Academic Word",
    pronunciation: "/məˈtɪk.jʊ.ləs/",
    meaning: "Showing great attention to detail; very careful, thorough, and precise.",
    exampleSentence: "Meticulous notebook revision helped him eliminate careless spelling mistakes.",
    synonymOrTip: "Great for essays describing disciplined study habits.",
  },
  {
    id: "vocab-break-the-ice",
    term: "Break the ice",
    kind: "Everyday Idiom",
    pronunciation: "Idiom · Conversation",
    meaning: "To do or say something friendly that removes nervousness and starts a comfortable conversation.",
    exampleSentence: "A short word-building game at the start of class helped new students break the ice.",
    synonymOrTip: "Ideal for Spoken English storytelling & group discussions.",
  },
  {
    id: "vocab-persevere",
    term: "Persevere",
    kind: "Academic Word",
    pronunciation: "/ˌpɜː.sɪˈvɪər/",
    meaning: "To continue steadily along a difficult path despite challenges or slow initial progress.",
    exampleSentence: "You are growing even when it feels slow—persevere with daily reading.",
    synonymOrTip: "Noun form: Perseverance (high-value board essay word).",
  },
  {
    id: "vocab-burn-midnight-oil",
    term: "Burn the midnight oil",
    kind: "Everyday Idiom",
    pronunciation: "Idiom · Academic",
    meaning: "To study or work attentively late into the night with sincere dedication.",
    exampleSentence: "Higher Secondary students burned the midnight oil before their final semester mock tests.",
    synonymOrTip: "Pair with disciplined time management in essays.",
  },
  {
    id: "vocab-brush-up-on",
    term: "Brush up on",
    kind: "Phrasal Verb",
    pronunciation: "Phrasal Verb",
    meaning: "To quickly review and improve knowledge or a skill you learned earlier.",
    exampleSentence: "Before the oral presentation, brush up on your phrasal verbs and transition words.",
    synonymOrTip: "Formal equivalent: revise / refresh.",
  },
];

export const BOARD_WRITING_TIPS: BoardWritingTip[] = [
  {
    id: "writing-formal-editorial-letter",
    formatTitle: "Editorial & Official Letters",
    examScope: "Classes 9, 10, 11 & 12 (WBBSE / WBCHSE / CBSE)",
    wordLimit: "120 – 150 Words",
    structureSteps: [
      "Header Block: Sender's address, crisp date (e.g., 14 November 2026), Recipient designation & address.",
      "Subject Line: 6–9 sharp words summarizing the exact civic or academic issue.",
      "Body in 3 Balanced Paragraphs: (1) Purpose of writing, (2) Concrete causes & impact, (3) Practical suggestions.",
      "Formal Sign-off: 'Yours sincerely,' / 'Yours truly,' with full name and neat spacing.",
    ],
    scoringSecret:
      "Examiners award immediate impression marks for clean left-aligned layout and a concise, underline-free Subject line.",
    sampleOpening:
      "Through the columns of your esteemed daily, I wish to draw the attention of the concerned authorities to...",
  },
  {
    id: "writing-newspaper-report",
    formatTitle: "Event & Newspaper Report Writing",
    examScope: "Classes 10 & 12 Board Examinations",
    wordLimit: "150 – 180 Words",
    structureSteps: [
      "Headline: Short, active, present-tense or verbless title (never a full sentence with a period).",
      "Byline & Dateline: 'By a Staff Reporter' followed by 'Falakata, 18 November:' at the start of paragraph 1.",
      "Lead Paragraph: Answer Who, What, When, and Where in the very first two sentences using Past Tense.",
      "Body & Closing: Add eye-witness or chief guest quotes in paragraph 2, and conclude with the outcome.",
    ],
    scoringSecret:
      "Keep tone strictly objective—avoid 'I' or 'We' inside newspaper reports.",
    sampleOpening:
      "Falakata, 18 November: A vibrant Annual Achievement Award Ceremony was organized at Subhash Pally yesterday to honour meritorious school learners...",
  },
  {
    id: "writing-unseen-comprehension",
    formatTitle: "Unseen Passage High-Speed Strategy",
    examScope: "All Classes (5–12) & Class 11 Semesters",
    wordLimit: "20–25 Minutes Time Budget",
    structureSteps: [
      "Read the Questions First: Spend 90 seconds scanning what the questions ask before reading the full text.",
      "Underline Anchor Keywords: Mark dates, proper nouns, cause-effect words ('however', 'consequently').",
      "Write in Your Own Syntax: Avoid blindly copying huge lines; match the tense of the question.",
      "Vocabulary Hunt: Always check the word's part of speech (noun/verb/adjective) before selecting its synonym from the passage.",
    ],
    scoringSecret:
      "Matching the exact tense and part of speech recovers 3–5 marks students commonly lose in unseen sections.",
    sampleOpening:
      "Tip: For 'Find a word from the passage meaning...', verify that an adjective clue is answered only with an adjective.",
  },
  {
    id: "writing-precis-paragraph",
    formatTitle: "Structured Paragraph & Précis Craft",
    examScope: "Classes 8–12 & Semester Assessments",
    wordLimit: "1/3rd Original Length (Précis) · 120 Words (Paragraph)",
    structureSteps: [
      "Topic Sentence: State the central idea boldly in line one.",
      "Supporting Evidence: Include 2–3 logical points connected with transitions ('Furthermore', 'Consequently', 'In contrast').",
      "Zero Redundancy (Précis): Remove decorative examples, quotations, and repeated statistics.",
      "Memorable Clincher: End with a forward-looking closing sentence that echoes your opening theme.",
    ],
    scoringSecret:
      "Never introduce outside opinions in a précis—compress only the author's original ideas in third-person indirect form.",
    sampleOpening:
      "Reading is a transformative habit that opens the gateway to boundless knowledge, disciplined imagination, and lasting academic clarity.",
  },
];

export const SPOKEN_FLUENCY_DRILLS: SpokenFluencyDrill[] = [
  {
    id: "drill-mirror-60",
    drillName: "The 60-Second Daily Reflection Drill",
    spokenLevel: "Level 2–3 · Basic to Intermediate",
    duration: "5 Minutes Daily",
    objective: "Train your brain to form English thoughts directly without translating word-by-word from Bengali or Hindi.",
    steps: [
      "Stand upright in front of a mirror each evening after school.",
      "Speak continuously for 60 seconds describing three things you learned or noticed today.",
      "Do not stop to fix minor errors—focus on steady rhythm and clear ending consonants.",
      "Repeat the same reflection a second time to notice how much smoother your second attempt flows.",
    ],
    sampleCue: "Prompt: 'Today in school, the most interesting moment was when...'",
  },
  {
    id: "drill-read-aloud-shadow",
    drillName: "Expressive Read-Aloud & Pause Control",
    spokenLevel: "Level 1–3 · Phonics & Reading Flow",
    duration: "8 Minutes Daily",
    objective: "Build crisp pronunciation, natural breath pauses at commas/periods, and voice confidence.",
    steps: [
      "Pick one 12-line English paragraph from a textbook or storybook.",
      "Read it aloud at 80% speed—clearly pronouncing final '-s', '-ed', and 'th' sounds.",
      "Pause for half a beat at commas and a full beat at periods so your voice never rushes.",
      "Close the book and summarize the paragraph in 3 spoken sentences of your own.",
    ],
    sampleCue: "Classroom rule: Clear, calm speed always sounds more fluent than fast, mumbled speech.",
  },
  {
    id: "drill-prep-speech",
    drillName: "P.R.E.P. Stage Speech Framework",
    spokenLevel: "Level 4–5 · Upper-Intermediate & Advanced",
    duration: "10 Minutes · Stage Prep",
    objective: "Organize impromptu speeches, debates, and interview answers in under 15 seconds.",
    steps: [
      "P (Point): State your main view clearly in one crisp sentence.",
      "R (Reason): Explain why you hold that view ('The primary reason is...').",
      "E (Example): Share one relatable real-life or classroom example.",
      "P (Point Restated): Close cleanly with a confident summary line.",
    ],
    sampleCue: "Try P.R.E.P. on: 'Why offline classroom learning builds stronger habits than studying alone.'",
  },
];
