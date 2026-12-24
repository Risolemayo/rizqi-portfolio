/** Placeholder case studies. Replace with real projects; the UI adapts to any number of entries. */

export type Project = {
  id: string;
  category: string;
  year: string;
  title: string;
  summary: string;
  role: string;
  outcome: string;
  /** Cover image URL. Leave undefined to show the clean surface fallback. */
  cover?: { src: string; alt: string };
};

export const projects: readonly Project[] = [
  {
    id: "social-campaign",
    category: "Social Media",
    year: "2026",
    title: "Campaign System for a Product Launch",
    summary:
      "A modular template set for feed, story and carousel formats that keeps a launch campaign consistent for weeks.",
    role: "Art direction, content design",
    outcome: "Placeholder — add the result here",
  },
  {
    id: "brand-identity",
    category: "Brand Identity",
    year: "2025",
    title: "Visual Identity for a Local Brand",
    summary:
      "Logo, colour, type and a compact guideline that a small team can apply without a designer in the room.",
    role: "Identity design, guidelines",
    outcome: "Placeholder — add the result here",
  },
  {
    id: "editorial-content",
    category: "Content Design",
    year: "2025",
    title: "Monthly Editorial Content Series",
    summary:
      "A recurring content format with a fixed grid and flexible storytelling, built for fast monthly production.",
    role: "Layout, illustration, copy support",
    outcome: "Placeholder — add the result here",
  },
];
