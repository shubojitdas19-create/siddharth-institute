import { INSTITUTE } from "@/data/institute";

export type LegalBlock = string | string[];

export interface LegalSection {
  id: string;
  title: string;
  body: LegalBlock[];
}

export interface LegalDocument {
  slug: "privacy" | "terms" | "admission-policy";
  href: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}

const NAME = INSTITUTE.brandTitle;
const PHONE = INSTITUTE.contact.phoneDisplay;
const EMAIL = INSTITUTE.contact.email;

export const LEGAL_UPDATED = "6 December 2026";

export const PRIVACY_POLICY: LegalDocument = {
  slug: "privacy",
  href: "/privacy",
  navLabel: "Privacy Policy",
  eyebrow: "Legal",
  title: "Privacy Policy",
  intro: `How ${NAME} collects, uses and protects the personal information of students, parents and guardians who use this website or visit our Falakata campus.`,
  updated: LEGAL_UPDATED,
  sections: [
    {
      id: "scope",
      title: "Who this policy covers",
      body: [
        `This policy applies to ${INSTITUTE.fullName} ("the Institute", "we", "us"), located at ${INSTITUTE.contact.fullAddress}, and to everyone who uses this website, submits an enquiry form or contacts us by phone or WhatsApp.`,
        "Our admission and contact forms are meant to be filled by a parent or guardian on behalf of a child. If you are a student under 18, please ask a parent or guardian to contact us for you.",
      ],
    },
    {
      id: "information-we-collect",
      title: "Information we collect",
      body: [
        "We collect only what is needed to respond to your enquiry and to run our classes:",
        [
          "Student name, class, medium and the programme or Spoken English level of interest.",
          "Guardian name and mobile / WhatsApp number, and an email address if you choose to share one.",
          "Current school and preferred batch timing, when you provide them.",
          "The message you write to us through the contact form.",
          "Basic technical data such as browser type and pages visited, used only to keep the website working well.",
        ],
        "We do not ask for bank, card, Aadhaar or other sensitive identity details through this website.",
      ],
    },
    {
      id: "how-we-use",
      title: "How we use your information",
      body: [
        [
          "To reply to admission and counselling enquiries and to schedule campus visits.",
          "To place a student in the correct class, medium, semester or Spoken English level.",
          "To share batch timings, test schedules, progress updates and parent-meeting notices.",
          "To improve this website and the clarity of the information we publish.",
        ],
        "We do not use your details for unrelated advertising and we never sell or rent personal information.",
      ],
    },
    {
      id: "sharing",
      title: "Sharing and third parties",
      body: [
        "Your information is seen only by the Centre Head and authorised teaching staff who need it to respond to you. We may disclose it where required by law or to protect the safety of students.",
        [
          "WhatsApp: when you tap a WhatsApp button, your message is sent through WhatsApp under its own privacy terms.",
          "Google Maps: the contact page embeds a map, which may set cookies from Google.",
          "Facebook: our page link takes you to Facebook, which has its own privacy policy.",
        ],
      ],
    },
    {
      id: "photos-videos",
      title: "Photographs and videos",
      body: [
        "Classroom photographs, event images and short videos shown in the Gallery are published only with the knowledge and consent of the student's parent or guardian. If you would like an image of your child removed, contact us and we will take it down promptly.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies",
      body: [
        "This website uses only the cookies and similar storage needed for it to function, such as keeping your portal login session active. We do not use cookies for advertising. Third-party embeds, such as Google Maps, may set their own cookies.",
      ],
    },
    {
      id: "retention-security",
      title: "Retention and security",
      body: [
        "We keep enquiry details only as long as needed to handle your request and for the period of a student's enrolment. We use reasonable administrative and technical safeguards, but no method of transmission over the internet is completely secure.",
      ],
    },
    {
      id: "your-rights",
      title: "Your choices and rights",
      body: [
        "In line with applicable Indian law, including the Digital Personal Data Protection Act, 2023, you may ask us to:",
        [
          "Tell you what personal information we hold about you or your child.",
          "Correct information that is inaccurate or incomplete.",
          "Delete your information, or stop contacting you, where we are not required to keep it.",
          "Withdraw consent previously given, including for gallery images.",
        ],
        `Send any such request to ${EMAIL} or call ${PHONE}. We will respond within a reasonable time.`,
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: [
        "We may update this policy from time to time. The date at the top of this page shows when it was last revised. Continued use of the website after an update means you accept the revised policy.",
      ],
    },
    {
      id: "grievance",
      title: "Contact and grievance",
      body: [
        `For questions or complaints about privacy, write to the Centre Head, Siddhartha Bhuimali, at ${EMAIL} or visit ${INSTITUTE.contact.shortAddress}.`,
      ],
    },
  ],
};

export const TERMS_AND_CONDITIONS: LegalDocument = {
  slug: "terms",
  href: "/terms",
  navLabel: "Terms & Conditions",
  eyebrow: "Legal",
  title: "Terms & Conditions",
  intro: `The terms that apply when you use the ${NAME} website, enrol a student or attend classes at our Falakata campus.`,
  updated: LEGAL_UPDATED,
  sections: [
    {
      id: "acceptance",
      title: "Acceptance of terms",
      body: [
        `By using this website or enrolling a student at ${NAME}, you agree to these terms. If you do not agree, please do not use the website or enrol.`,
      ],
    },
    {
      id: "services",
      title: "Our services",
      body: [
        `${NAME} is a private coaching institute offering offline, in-person English coaching for Classes 1 to 12, semester-wise Class 11 batches, a 5-level Spoken English programme and special Mathematics and Science batches.`,
        "We are a coaching institute only. We are not a school or an examination board, and board or university names on this website are used solely to describe the syllabus we support.",
      ],
    },
    {
      id: "admissions",
      title: "Enquiries and admission",
      body: [
        [
          "Submitting an enquiry on this website only requests a seat or demo. It does not confirm admission.",
          "Admission is confirmed in person after campus counselling and a level check with the Centre Head.",
          "Batch allotment depends on class, medium, level and seat availability. We may suggest a different batch if it suits the student better.",
        ],
        "Our Admission & Fee Policy forms part of these terms.",
      ],
    },
    {
      id: "fees",
      title: "Fees and payment",
      body: [
        "Fees are paid in person at the campus and acknowledged with a receipt. This website does not collect online payments, and we will never ask you to transfer money to a personal account in order to book a seat. Please verify any payment request by calling the campus.",
      ],
    },
    {
      id: "conduct",
      title: "Student conduct and attendance",
      body: [
        [
          "Students are expected to attend regularly, arrive on time and complete assigned classwork and notebook tasks.",
          "Respectful behaviour towards teachers, classmates and the campus is required.",
          "Repeated misconduct or disruption may lead to a warning, a parent meeting or, in serious cases, withdrawal of the seat.",
          "Parents are encouraged to track progress through scheduled tests, reports and parent-teacher meetings.",
        ],
      ],
    },
    {
      id: "results",
      title: "Results and outcomes",
      body: [
        "Academic results depend on a student's effort, attendance and ability as well as our teaching. Results, certificates and testimonials shown on this website are examples of past achievements and are not a guarantee of any particular marks, rank or outcome.",
      ],
    },
    {
      id: "portal",
      title: "Portal accounts",
      body: [
        "Student, teacher and admin portal logins are for authorised users only. Keep your credentials private, do not share them, and tell us promptly if you suspect misuse. We may suspend access that is misused.",
      ],
    },
    {
      id: "content",
      title: "Website content and ownership",
      body: [
        "The text, logo, photographs, study material and design on this website belong to the Institute or its licensors. You may view and share pages for personal, non-commercial use, but you may not copy, resell or republish our material without written permission.",
      ],
    },
    {
      id: "liability",
      title: "Limitation of liability",
      body: [
        "We take reasonable care to keep information on this website accurate and up to date, but it is provided on an as-is basis. To the extent permitted by law, the Institute is not liable for indirect losses arising from use of the website or from temporary unavailability of it. Nothing here limits any right you have under Indian consumer law.",
      ],
    },
    {
      id: "changes-law",
      title: "Changes and governing law",
      body: [
        "We may revise these terms from time to time; the updated date above shows the latest version. These terms are governed by the laws of India, and disputes are subject to the jurisdiction of the courts having authority over Alipurduar district, West Bengal.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      body: [
        `Questions about these terms can be sent to ${EMAIL} or discussed by phone on ${PHONE}.`,
      ],
    },
  ],
};

export const ADMISSION_POLICY: LegalDocument = {
  slug: "admission-policy",
  href: "/admission-policy",
  navLabel: "Admission & Fee Policy",
  eyebrow: "Admissions 2027–28",
  title: "Admission & Fee Policy",
  intro:
    "A clear guide to how admission works, how fees are paid and what happens if you need to change or leave a batch.",
  updated: LEGAL_UPDATED,
  sections: [
    {
      id: "process",
      title: "Admission process",
      body: [
        [
          "Send a seat or demo enquiry through the website, or call or WhatsApp the campus.",
          "Visit the Subhash Pally campus with your ward for counselling and a friendly level check.",
          "Complete offline registration, receive the batch schedule and begin in-person classes.",
        ],
        "Admission is final only after registration is completed at the campus.",
      ],
    },
    {
      id: "eligibility",
      title: "Batches and eligibility",
      body: [
        [
          "Separate batches run for Class 5 English Medium and Class 5 Bengali Medium.",
          "Class 11 is taught semester-wise, from Semester 1 to Semester 4.",
          "Spoken English follows a 5-level ladder, and placement is decided at the level check.",
          "Seats in each batch are limited to keep individual attention high.",
        ],
      ],
    },
    {
      id: "fees",
      title: "Fee structure and payment",
      body: [
        "Fee details for each class, programme and level are shared at the campus during counselling. Fees are paid in person and a receipt is issued for every payment.",
        "We do not accept admission fees through the website. Please keep your receipts safe, as they are your proof of payment.",
      ],
    },
    {
      id: "refunds",
      title: "Withdrawal and refunds",
      body: [
        [
          "Fees paid for a period of classes that has already begun are not refundable.",
          "If you decide not to join before the first class of a new period, tell the Centre Head in person or in writing as early as possible.",
          "Any refund or adjustment against a later period is decided at the discretion of the Centre Head, considering the circumstances.",
          "Fees are not transferable from one student to another.",
        ],
      ],
    },
    {
      id: "changes",
      title: "Batch changes",
      body: [
        "If a student finds a batch unsuitable, the Centre Head may move them to a better-fitting batch of the same class or level, subject to seat availability and any fee difference.",
      ],
    },
    {
      id: "schedule",
      title: "Schedule, holidays and absence",
      body: [
        `Regular classes run Monday to Saturday. Timings are shared at admission and may be adjusted for exams, festivals or unavoidable reasons, with notice to parents. Please inform us in advance when a student will be absent so that missed work can be explained.`,
      ],
    },
    {
      id: "parents",
      title: "Parent communication",
      body: [
        "We share progress through class tests, reports and scheduled parent-teacher meetings. Please keep your contact number up to date so that notices reach you.",
      ],
    },
    {
      id: "help",
      title: "Questions",
      body: [
        `For anything not covered here, call ${PHONE} or visit ${INSTITUTE.contact.shortAddress} during campus hours.`,
      ],
    },
  ],
};

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  PRIVACY_POLICY,
  TERMS_AND_CONDITIONS,
  ADMISSION_POLICY,
];
