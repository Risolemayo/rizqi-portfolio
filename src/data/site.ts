/** Site-wide copy and links. Components read from here; nothing is hard-coded in the UI. */

export type Language = "id" | "en";

export const LANGUAGES: readonly { code: Language; label: string; name: string }[] = [
  { code: "id", label: "ID", name: "Bahasa Indonesia" },
  { code: "en", label: "EN", name: "English" },
];

export const DEFAULT_LANGUAGE: Language = "en";

export const site = {
  name: "Rizqi Addy Wicaksono",
  nav: [
    { label: "Work", href: "#work" },
    { label: "Contact", href: "#contact" },
  ],
  cta: { label: "Get in Touch", href: "#contact" },
  hero: {
    eyebrow: "Portfolio 2026 · Graphic & Social Media Designer",
    availability: "Open to opportunities",
    headline: "Designed to Look Right, Built to Work.",
    subheadline:
      "I design brand visuals and social content that stay consistent across every post and format — clear systems first, then the details that make people stop scrolling.",
  },
  works: {
    title: "Curated Works",
    caseStudyLabel: "View Case Study",
  },
  contact: {
    headline: "Have a role or project in mind?",
    subcopy: "Open to new opportunities and collaborations. Reach out and let's talk.",
  },
  copyright: "All rights reserved.",
} as const;

export type ContactLink = {
  id: "email" | "cv" | "whatsapp" | "instagram" | "behance" | "linkedin";
  label: string;
  /** Short descriptor shown under the label. */
  hint: string;
  /** Leave empty until the real address is known; the button then stays in place without leaving the page. */
  href: string;
  external: boolean;
};

export const contactLinks: readonly ContactLink[] = [
  { id: "email", label: "Email", hint: "Write to me", href: "", external: false },
  { id: "cv", label: "CV", hint: "Download PDF", href: "", external: true },
  { id: "whatsapp", label: "WhatsApp", hint: "Chat directly", href: "", external: true },
  { id: "instagram", label: "Instagram", hint: "Daily work", href: "", external: true },
  { id: "behance", label: "Behance", hint: "Full projects", href: "", external: true },
  { id: "linkedin", label: "LinkedIn", hint: "Experience", href: "", external: true },
];
