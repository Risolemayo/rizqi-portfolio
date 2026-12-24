/**
 * All interface copy, in both languages, plus the contact addresses.
 * The file name, export names and keys are a fixed contract: replace values only.
 */

export type Lang = "en" | "id";

/**
 * Contact addresses. Leave a value empty until it is known; its button then stays in place.
 * email: an address (or a full mailto: link). whatsapp: a number with country code (or a full link).
 * cv, instagram, behance, linkedin: full URLs (a CV in public/ is "/cv.pdf").
 */
export const CONTACT_LINKS = {
  email: "",
  cv: "",
  whatsapp: "",
  instagram: "",
  behance: "",
  linkedin: "",
};

export const TRANSLATIONS = {
  en: {
    nav: {
      work: "Work",
      contact: "Contact",
      cta: "Get in Touch",
    },
    hero: {
      eyebrow: "Portfolio 2026 · Graphic & Social Media Designer",
      availability: "Open to opportunities",
      headline: "Designed to Look Right, Built to Work.",
      subheadline:
        "I design brand visuals and social content that stay consistent across every post and format — clear systems first, then the details that make people stop scrolling.",
    },
    works: {
      sectionTitle: "Curated Works",
      roleLabel: "Role",
      outcomeLabel: "Outcome",
      viewCaseStudy: "View Case Study",
    },
    modal: {
      close: "Close",
      tabFinal: "Final Output",
      tabProcess: "Design Process",
      clientLabel: "Client",
      roleLabel: "Role",
      scopeLabel: "Scope",
      summaryHeading: "Summary",
      processHeading: "Process",
      deliverablesHeading: "Final Deliverables",
      zoomHint: "Click an image to zoom",
    },
    footer: {
      eyebrow: "Contact",
      headline: "Have a role or project in mind?",
      subcopy: "Open to new opportunities and collaborations. Reach out and let's talk.",
      links: {
        email: "Email",
        cv: "CV",
        whatsapp: "WhatsApp",
        instagram: "Instagram",
        behance: "Behance",
        linkedin: "LinkedIn",
      },
      copyright: "All rights reserved.",
    },
  },
  id: {
    nav: {
      work: "Karya",
      contact: "Kontak",
      cta: "Hubungi Saya",
    },
    hero: {
      eyebrow: "Portofolio 2026 · Desainer Grafis & Media Sosial",
      availability: "Terbuka untuk peluang baru",
      headline: "Dirancang Tampil Tepat, Dibangun untuk Bekerja.",
      subheadline:
        "Saya merancang visual brand dan konten media sosial yang konsisten di setiap unggahan dan format — sistem yang jelas lebih dulu, lalu detail yang membuat orang berhenti menggulir.",
    },
    works: {
      sectionTitle: "Karya Pilihan",
      roleLabel: "Peran",
      outcomeLabel: "Hasil",
      viewCaseStudy: "Lihat Studi Kasus",
    },
    modal: {
      close: "Tutup",
      tabFinal: "Hasil Akhir",
      tabProcess: "Proses Desain",
      clientLabel: "Klien",
      roleLabel: "Peran",
      scopeLabel: "Lingkup",
      summaryHeading: "Ringkasan",
      processHeading: "Proses",
      deliverablesHeading: "Hasil Kerja Akhir",
      zoomHint: "Klik gambar untuk memperbesar",
    },
    footer: {
      eyebrow: "Kontak",
      headline: "Punya posisi atau proyek yang cocok?",
      subcopy: "Terbuka untuk peluang dan kolaborasi baru. Hubungi saya, mari berbincang.",
      links: {
        email: "Email",
        cv: "CV",
        whatsapp: "WhatsApp",
        instagram: "Instagram",
        behance: "Behance",
        linkedin: "LinkedIn",
      },
      copyright: "Hak cipta dilindungi.",
    },
  },
};
