# SIDDHARTHA INSTITUTE FOR ENGLISH (ADVANCE ENGLISH)
## Master Frontend Design Specification & 17-Step Build Documentation

---

## PART 1: CORE INSTRUCTIONS FOR THE AI BUILDER

### 1.1 Your Role & Primary Objective
You are acting as a **Senior UI/UX Designer and Lead Frontend Engineer**. Your task is to design and build the complete, production-ready **frontend website** for **SIDDHARTHA INSTITUTE FOR ENGLISH (ADVANCE ENGLISH)** — a premier, offline English coaching institute located in Falakata, Alipurduar, West Bengal.

### 1.2 Strict Scope Rule (FRONTEND ONLY)
- **DO NOT** build backend APIs, server-side databases, ORM schemas, or live authentication servers.
- **DO** make every interactive element (Admission Inquiry Form, Contact Form, Student/Teacher/Admin Login Modals, Batch Filters, Gallery Lightbox, Video Player, Certificate Viewer, and Study Corner filters) **100% functional on the frontend** using React state, smooth transitions, realistic validation, loading states, and clean confirmation/feedback UI.

### 1.3 Execution Protocol: One Step at a Time (CRITICAL)
- **NEVER** combine multiple steps or build an entire page/app in a single turn.
- Follow the **17-Step Build Plan in Part 5 strictly in order** (Step 1 → Step 2 → ... → Step 17).
- Complete **ONLY the current requested step**, verify that it compiles cleanly without broken imports or layout issues, and **STOP immediately to wait for user approval** before moving to the next step.
- Treat every single section and inner page as a bespoke, flagship piece of UI craftsmanship.

### 1.4 Mandatory Local Asset Inspection (Read Before Designing)
Real institute assets are already inside the `public/` directory. **Before writing copy or selecting visuals, you MUST inspect and utilize these local files:**

1. **Teacher Biography (`public/About Teacher.jpeg`):**
   - Carefully read all text, qualifications, achievements, phone/contact details (if listed), and teaching philosophy inside this image.
   - Extract and accurately reflect Siddhartha Bhuimali's credentials and story in the Homepage **Director's Desk** section and on the `/about` page.
2. **Official Certificates & Recognition (`public/Achievements/`):**
   - Contains **9 PDF files**:
     - `Udyam Registration Certificate.pdf` *(Government MSME/Udyam Registration — highlight this as a major institutional trust & authenticity credential!)*
     - `Completion_Certification.pdf`
     - `Certificate.pdf`, `Certificate-1.pdf`, `Certificate-2.pdf`, `Certificate-4.pdf`, `Certificate-5.pdf`, `Certificate-6.pdf`, `Certificate-7.pdf`
   - Inspect these PDFs to understand their titles/purposes and present them as interactive, verifiable credential cards (with modal preview or direct PDF open) on `/about`, `/results`, and a trust preview on the Homepage.
3. **Real Classroom Photos & Videos (`public/photos/`):**
   - Contains **22 `.jpeg` photographs** (`WhatsApp Image 2026-12-06 at 07.43.00.jpeg` through `07.43.30.jpeg`) capturing real offline classrooms, students, award ceremonies, and institute events.
   - Contains **3 `.mp4` videos** (`WhatsApp Video 2026-12-06 at 07.43.05.mp4`, `07.43.06.mp4`, `07.43.31.mp4`) showcasing live student participation and classroom sessions.
   - Use the best, sharpest photos across the Hero visual showcase, Results/Awards highlights, and About page, and populate `/gallery` with **all 22 photos and 3 playable videos**. Never replace authentic institute photography with generic stock images.
4. **Facebook Reference:**
   - Official Page: `https://www.facebook.com/share/1DQyPKoAmL/`
   - Use any publicly accessible details or tone if available, and link to it prominently in the Contact page and Footer.

### 1.5 Technical Stack (Already Initialized)
- **Framework:** Next.js (App Router) + React + TypeScript
- **Styling:** Tailwind CSS v4 + `tw-animate-css`
- **UI Library:** shadcn/ui (Radix UI, `Sera` preset — Lucide Icons, Playfair Display + Noto Sans)
- **Folder Convention:**
  - `src/app/` — App Router pages (`page.tsx`, `about/`, `results/`, `gallery/`, `study-corner/`, `contact/`)
  - `src/components/institute/` — Custom, modular institute sections and components
  - `src/components/ui/` — shadcn/ui primitives
  - `src/data/` — Clean TypeScript data files (`institute.ts`, `batches.ts`, `gallery.ts`, `achievements.ts`, `studyCorner.ts`)

---

## PART 2: DESIGN VISION & AESTHETIC DIRECTION

### 2.1 The Goal: Premium, Professional & Attractive
This website must look like a **flagship, high-end modern educational brand** — warm, trustworthy, prestigious, and visually captivating. It should immediately reassure parents of academic discipline while inspiring students to master **Advance English** and speak with confidence.

### 2.2 Creative Liberty
You have **full creative liberty** to design standout, modern editorial layouts, bespoke section compositions, asymmetrical grids, and refined interactive touches. Avoid generic, boxy SaaS templates.

### 2.3 Visual Guardrails
- **Light-First & Bright (AVOID Dark-Heavy Designs):**
  - Do **not** use a dark theme or heavy dark sections. Keep the website bright, airy, and scholarly.
  - Recommended Palette: Warm Ivory / Paper White (`#FAF8F5` / `#FFFFFF`) base backgrounds, Deep Ink Charcoal (`#161922`) for crisp readability, a regal primary brand color (**Deep Oxford Navy** `#1B365D` or **Academic Burgundy** `#8B1E3F`), and **Scholarly Gold / Amber** (`#D49A2A`) for badges, borders, and achievement accents.
  - Use subtle tonal surface shifts (e.g., `#FAF8F5` → `#F3EFE6` → `#FFFFFF`) to separate sections gracefully.
- **Editorial Typography:**
  - Pair a refined serif (`Playfair Display` or `Fraunces`) for display headings, pull-quotes, and literary prestige with a crisp, modern sans-serif (`Work Sans`, `Plus Jakarta Sans`, or `Noto Sans`) for UI, batch cards, and forms.
- **Premium Animations & Micro-Interactions (Every Page & Section):**
  - Smooth scroll-triggered entrance animations (staggered fade-up, subtle scale-in) across every page and section, respecting `prefers-reduced-motion`.
  - Tactile hover effects on cards, buttons, and photo frames (soft elevation, subtle image zoom, animated nav underlines).
  - Smooth tab indicator transitions in the Courses explorer, seamless marquee ticker in the announcement bar, and fluid modal/lightbox transitions.
- **Equal Excellence on PC & Mobile (100% Responsive):**
  - Every section must look intentional and well-proportioned on desktop monitors (`1440px+`), laptops, tablets, and mobile phones (`360px+`).
  - Zero horizontal overflow, face-safe portrait cropping (`object-cover object-top`), touch-friendly tap targets, a sticky header, and a polished slide-out mobile navigation drawer.

---

## PART 3: OFFICIAL INSTITUTE DATA & EXACT ARCHITECTURE

### 3.1 Official Contact & Brand Details
- **Centre Name:** SIDDHARTHA INSTITUTE FOR ENGLISH (ADVANCE ENGLISH)
- **Centre Head:** Siddhartha Bhuimali
- **Teaching Mode:** Offline (In-Person Classroom Coaching)
- **Address:** Subhash Pally, Falakata, Alipurduar, West Bengal, PIN - 735211
- **Email:** `bhuimalisiddhartha5@gmail.com`
- **Facebook:** `https://www.facebook.com/share/1DQyPKoAmL/`
- **Phone / WhatsApp:** Extract from `public/About Teacher.jpeg` if present; otherwise store a clearly labeled placeholder (`+91 XXXXX XXXXX`) in `src/data/institute.ts` so it can be updated in one place.

### 3.2 Navigation Bar & Portal Login System
- **Left:** Refined Brand Wordmark — **Siddhartha Institute for English** with an *Advance English* subtitle/badge.
- **Center Navigation Links:**
  - `Courses` *(smooth-scroll shortcut to `/#courses`)*
  - `Admissions` *(smooth-scroll shortcut to `/#admissions`)*
  - `About & Faculty` (`/about`)
  - `Results` (`/results`)
  - `Gallery` (`/gallery`)
  - `Study Corner` (`/study-corner`)
  - `Contact` (`/contact`)
- **Right Actions:**
  - **Login Dropdown Button:** Opens a sleek role-selector menu with three distinct entries:
    1. **Student Login**
    2. **Teacher Login**
    3. **Admin Login**
    - Clicking any option opens a polished, role-aware **Login Modal** (Frontend UI only: role switcher tabs, ID/Email + Password inputs, Remember Me, and a clean "Demo / Portal UI Preview" feedback state).
  - **Primary CTA:** `Apply / Enquire` *(scrolls smoothly to `/#admissions`)*.

### 3.3 Exact Course & Batch Structure (Homepage `#courses`)
The institute's core identity is **English (Advance English)**. You MUST keep the following **three categories strictly separate** (e.g., via a 3-tab interactive explorer) so parents and students never confuse them:

#### Track 1: School Academic Batches (English-Focused Class-Wise Coaching)
Organized into 3 clear academic wings:
1. **Primary Wing (Classes 1–5):**
   - Class 1 — English Medium
   - Class 2 — English Medium
   - Class 3 — English Medium
   - Class 4 — English Medium
   - **Class 5 — English Medium** *(MUST be a separate batch card/option)*
   - **Class 5 — Bengali Medium** *(MUST be a separate batch card/option — NEVER merge with Class 5 English Medium)*
2. **Secondary Wing (Classes 6–10):**
   - Class 6 — Bengali & English Medium
   - Class 7 — All Mediums
   - Class 8 — All Mediums
   - Class 9 — All Mediums
   - Class 10 — All Mediums
3. **Higher Secondary Wing (Classes 11–12):**
   - **Class 11 — Semester-wise:** MUST display **4 individual selectable semester options** (`Semester 1`, `Semester 2`, `Semester 3`, `Semester 4`)
   - Class 12 — All Mediums

#### Track 2: Spoken English Programmes (5-Level Fluency Ladder)
Presented as a clear, motivating 5-level progression path:
- **Level 1:** Phonic Fun Family
- **Level 2:** Basic Spoken English
- **Level 3:** Intermediate Spoken English
- **Level 4:** Upper-Intermediate Spoken English
- **Level 5:** Advanced Spoken English

#### Track 3: Special Subject Batches
Presented in its own separate tab/block as focused academic support alongside English:
- **Special Mathematics Batch**
- **Special Science Batch**

> **Interactive Batch-to-Admission Sync:** Every batch card must include an **"Enquire for this Batch"** button that smoothly scrolls to `#admissions` on the homepage and automatically pre-selects that exact Category + Batch (including the specific Class 5 medium or Class 11 semester) in the admission form.

---

## PART 4: PAGE-BY-PAGE BLUEPRINT

### 4.1 Homepage (`/`)
1. **Top Announcement Ticker:** Smooth scrolling strip for *Offline Admissions Open*, *Class 11 Semester-Wise Batches*, *5-Level Spoken English*, and *Udyam Registered Institute*.
2. **Editorial Hero Section:** Compelling headline positioning **Siddhartha Institute for English (Advance English)** as Falakata's premier offline English coaching hub, dual CTAs (`Explore Batches` + `Book Admission / Demo`), an attractive multi-photo showcase using real images from `public/photos/`, and a clean bottom **Trust Strip** (*Offline Classroom Mentorship · Udyam Registered · Classes 1–12 & 5-Level Spoken English · Falakata, Alipurduar*).
3. **Courses & Batch Explorer (`#courses`):** The 3-category interactive showcase mapped in Section 3.3.
4. **The "Advance English" Advantage:** High-craft editorial section highlighting the institute's 4 core pillars (*Deep Grammar Architecture, Real-World Spoken Fluency, Individual Offline Attention, Regular Assessments & Exam Excellence*).
5. **From the Director's Desk (Siddhartha Bhuimali):** Warm editorial spotlight featuring `public/About Teacher.jpeg` and the extracted bio/credentials, a signature quote, and a CTA to `/about`.
6. **Results, Awards & Official Recognition Preview:** Showcase award ceremony photos from `public/photos/` paired with official certification badges (including Udyam Registration from `public/Achievements/`), linking to `/results`.
7. **Campus & Classroom Glimpse:** Attractive bento/masonry preview of real classroom photos + a featured video teaser from `public/photos/`, linking to `/gallery`.
8. **Admissions & Seat Inquiry (`#admissions`):** Clean 2-column offline admission section:
   - *Left:* Simple 3-step offline enrollment guide + Falakata campus address & quick contact card.
   - *Right:* Interactive **Admission Inquiry Form** with dynamic dropdowns (Category → exact Batch / Class 5 Medium / Class 11 Semester 1–4, Student Name, Guardian Phone, Current School, Message) + polished confirmation state.
9. **Footer:** Brand wordmark, Falakata address, email, Facebook link, quick links, Portal Login shortcuts (`Student`, `Teacher`, `Admin`), and copyright.

### 4.2 About & Faculty (`/about`)
- Editorial page header with institute story, mission, and offline classroom philosophy.
- Detailed **Centre Head Spotlight** for **Siddhartha Bhuimali** (incorporating all details read from `public/About Teacher.jpeg`).
- **Teaching Methodology & Offline Classroom Environment** (illustrated with real classroom photos).
- **Official Registrations & Certifications** showcasing `Udyam Registration Certificate.pdf` and other credentials from `public/Achievements/`.

### 4.3 Results & Achievers (`/results`)
- Celebratory Hall of Fame header.
- **Award Ceremonies & Student Recognition** showcase using the stage/award photos from `public/photos/`.
- **Certificates & Institutional Achievements Grid** displaying all 9 PDFs from `public/Achievements/` with clean cards and a "View Certificate (PDF)" modal/viewer.
- **Student & Parent Testimonials** highlighting confidence, grammar mastery, and board exam growth.

### 4.4 Gallery (`/gallery`)
- Filterable media gallery with category tabs: `All`, `Classrooms`, `Award Ceremonies`, `Student Activities`, and `Videos`.
- Displays all **22 `.jpeg` photos** and **3 `.mp4` videos** from `public/photos/`.
- Clicking any photo opens a smooth, full-screen **Lightbox Viewer** (Next/Prev navigation + Escape key); clicking any video opens a clean **Video Player Modal**.

### 4.5 Study Corner (`/study-corner`)
- Interactive English learning hub showcasing **Advance English** expertise.
- Filterable tabs: `Grammar Insights`, `Daily Vocabulary & Idioms`, `Board Writing Tips`, and `Spoken Fluency Drills`.
- Interactive cards (expandable grammar rules, flip/reveal vocabulary & idiom flashcards, and structured writing tips).

### 4.6 Contact Us (`/contact`)
- Offline campus address card: **Subhash Pally, Falakata, Alipurduar, PIN - 735211**.
- Embedded Google Map centered on Falakata, Alipurduar (735211).
- Direct Email (`bhuimalisiddhartha5@gmail.com`), Facebook Page button (`https://www.facebook.com/share/1DQyPKoAmL/`), and offline visiting hours.
- Clean frontend Contact Form with validation and confirmation state.

---

## PART 5: 17-STEP GRANULAR BUILD PLAN (EXECUTE ONE STEP AT A TIME)

> **RULE:** Complete **one step per turn**. After finishing a step, briefly summarize what was created/updated and **wait for user approval** before starting the next step.

### Step 1 — Asset Audit Only (No Code Yet)
- **Task:** Inspect `public/About Teacher.jpeg`, all 25 files in `public/photos/` (22 images + 3 videos), and all 9 PDFs in `public/Achievements/`.
- **Deliverable:** Present a clean summary of:
  1. All text, qualifications, and details extracted from `About Teacher.jpeg`.
  2. Categorized mapping of the best photos/videos for Hero, Director's Desk, Results/Awards, and Gallery.
  3. Titles/purposes of the 9 PDF certificates (highlighting `Udyam Registration Certificate.pdf`).
- **Gate:** Wait for user confirmation before writing any code.

### Step 2 — Structured Frontend Data Layer
- **Files:** `src/data/institute.ts`, `src/data/batches.ts`, `src/data/gallery.ts`, `src/data/achievements.ts`, `src/data/studyCorner.ts`
- **Task:** Encode all verified details from Step 1, exact local file paths (properly handling spaces in filenames), and the strict 3-track batch rules (Class 5 English/Bengali split, Class 11 Semesters 1–4, 5-Level Spoken English, Special Math & Science).
- **Gate:** Wait for approval.

### Step 3 — Design System, Typography & Scroll Animation Engine
- **Files:** `src/app/globals.css`, `src/app/layout.tsx`, `src/components/institute/MotionReveal.tsx`
- **Task:** Configure the light-first academic palette tokens, Google Fonts (editorial serif + crisp sans-serif), SEO metadata, smooth scrolling, keyframe animations (`fade-up`, `marquee`, `float`), and a reusable `IntersectionObserver`-based `MotionReveal` wrapper.
- **Gate:** Wait for approval.

### Step 4 — Announcement Ticker & Sticky Header Navigation
- **Files:** `src/components/institute/AnnouncementBar.tsx`, `src/components/institute/Header.tsx`
- **Task:** Build the seamless top marquee strip and sticky light-glass header with the brand wordmark, desktop nav (`Courses` → `/#courses`, `Admissions` → `/#admissions`, `About & Faculty`, `Results`, `Gallery`, `Study Corner`, `Contact`), Login dropdown trigger (Student / Teacher / Admin), Apply CTA, and a responsive slide-out mobile drawer.
- **Gate:** Wait for approval.

### Step 5 — Role-Based Portal Login Modal & Footer
- **Files:** `src/components/institute/LoginModal.tsx`, `src/components/institute/Footer.tsx`
- **Task:** Build the frontend-only role-based Login Modal (Student, Teacher, Admin tabs with validation & preview feedback) wired to the Header dropdown, plus the structured Footer with Falakata address, email, Facebook link, quick links, and portal login triggers.
- **Gate:** Wait for approval.

### Step 6 — Homepage: Editorial Hero Section & Trust Strip
- **Files:** `src/components/institute/Hero.tsx`, `src/app/page.tsx` (initial shell with AnnouncementBar, Header, Hero, Footer)
- **Task:** Design a high-impact, bright editorial Hero featuring dual CTAs, a curated real-photo visual showcase from `public/photos/`, subtle motion accents, and the bottom institutional Trust Strip.
- **Gate:** Wait for approval.

### Step 7 — Homepage: Courses & Batches Explorer (`#courses`)
- **Files:** `src/components/institute/CoursesSection.tsx` (wired into `src/app/page.tsx`)
- **Task:** Build the 3-tab interactive explorer keeping **School Academic Batches**, **Spoken English Programmes (5 Levels)**, and **Special Subject Batches** strictly separate, enforcing the Class 5 English/Bengali Medium split and Class 11 Semesters 1–4 selector, with an `"Enquire for this Batch"` action on each card.
- **Gate:** Wait for approval.

### Step 8 — Homepage: The "Advance English" Methodology Section
- **Files:** `src/components/institute/AdvanceMethod.tsx` (wired into `src/app/page.tsx`)
- **Task:** Create a visually distinct, light-editorial section presenting the 4 signature pillars of Siddhartha Institute's offline teaching approach with refined icons, typography, and hover interactions.
- **Gate:** Wait for approval.

### Step 9 — Homepage: Director's Desk Spotlight
- **Files:** `src/components/institute/DirectorSpotlight.tsx` (wired into `src/app/page.tsx`)
- **Task:** Build a prestigious, warm spotlight introducing **Siddhartha Bhuimali** using `public/About Teacher.jpeg`, extracted credentials, a signature quote, and a link to `/about`.
- **Gate:** Wait for approval.

### Step 10 — Homepage: Results & Gallery Previews
- **Files:** `src/components/institute/ResultsPreview.tsx`, `src/components/institute/GalleryPreview.tsx` (wired into `src/app/page.tsx`)
- **Task:** Build the award ceremony + Udyam/certificate recognition preview linking to `/results`, followed by a curated classroom photo & video teaser bento grid linking to `/gallery`.
- **Gate:** Wait for approval.

### Step 11 — Homepage: Admissions & Batch Inquiry Section (`#admissions`)
- **Files:** `src/components/institute/AdmissionsSection.tsx` (connected with `CoursesSection` in `src/app/page.tsx`)
- **Task:** Build the 2-column offline admission section (3-step guide + interactive Admission Form with dynamic Category → Batch / Class 5 Medium / Class 11 Semester dropdowns auto-filled when clicking any batch in `#courses`, plus frontend confirmation UI).
- **Gate:** Wait for approval.

### Step 12 — Inner Page: About & Faculty (`/about`)
- **Files:** `src/app/about/page.tsx`
- **Task:** Build the full About & Faculty page featuring the institute's story, complete Siddhartha Bhuimali profile (`About Teacher.jpeg`), offline classroom highlights, and official registrations/certificates showcase.
- **Gate:** Wait for approval.

### Step 13 — Inner Page: Results & Achievers (`/results`)
- **Files:** `src/app/results/page.tsx`
- **Task:** Build the Hall of Fame page with award ceremony highlights, student/parent testimonials, and an interactive grid for all 9 PDFs in `public/Achievements/` with a clean Certificate Viewer modal / PDF preview.
- **Gate:** Wait for approval.

### Step 14 — Inner Page: Photo & Video Gallery (`/gallery`)
- **Files:** `src/app/gallery/page.tsx`
- **Task:** Build the filterable media gallery (`All`, `Classrooms`, `Award Ceremonies`, `Student Activities`, `Videos`) displaying all 22 photos and 3 playable `.mp4` videos from `public/photos/`, complete with a full-screen Photo Lightbox and Video Player Modal.
- **Gate:** Wait for approval.

### Step 15 — Inner Page: Study Corner (`/study-corner`)
- **Files:** `src/app/study-corner/page.tsx`
- **Task:** Build the interactive Advance English learning hub with category filters (`Grammar Insights`, `Daily Vocabulary & Idioms`, `Board Writing Tips`, `Spoken Fluency Drills`) and engaging flip/expandable study cards.
- **Gate:** Wait for approval.

### Step 16 — Inner Page: Contact Us (`/contact`)
- **Files:** `src/app/contact/page.tsx`
- **Task:** Build the Falakata campus Contact page with address card (`Subhash Pally, Falakata, Alipurduar, PIN - 735211`), embedded Google Map, Email (`bhuimalisiddhartha5@gmail.com`), Facebook Page link, offline visiting hours, and a validated frontend Contact Form.
- **Gate:** Wait for approval.

### Step 17 — Final Responsive QA & Build Verification
- **Task:** Audit every route on Desktop (`1440px`), Tablet (`768px`), and Mobile (`375px`) for zero horizontal overflow, proper image framing (`object-top` on portraits), working `#courses`/`#admissions` hash jumps from inner pages, working asset paths with spaces, and run `npm run build` to guarantee zero TypeScript or Next.js build errors.