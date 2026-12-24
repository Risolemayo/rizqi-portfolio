/**
 * All interface copy, in both languages, plus the contact addresses.
 * The file name, export names and keys are a fixed contract: replace values only.
 */

export type Lang = "en" | "id";

export const CONTACT_LINKS = {
  email: "mailto:rizqiaddy010@gmail.com",
  cv: "https://drive.google.com/drive/u/0/folders/1IFDzwPUBPPWPKGfL7kR5j3w0G8SoO_R5",
  whatsapp: "https://wa.me/6288220690751",
  instagram: "https://instagram.com/rzqiaddy",
  behance: "https://behance.net/rizqi-addy",
  linkedin: "https://linkedin.com/in/rizqi-addy",
};

export const TRANSLATIONS = {
  en: {
    nav: {
      work: "Work",
      contact: "Contact",
      cta: "Let's Talk",
    },
    hero: {
      eyebrow: "PORTFOLIO 2026 · GRAPHIC & SOCIAL MEDIA DESIGNER",
      availability: "Open to opportunities",
      headline: "Designed to Look Right, Built to Work.",
      subheadline:
        "Selected case studies in brand systems, social media campaigns, and cohesive multi-format collateral.",
    },
    works: {
      sectionTitle: "Curated Works",
      roleLabel: "Role",
      outcomeLabel: "Outcome",
      viewCaseStudy: "Inspect Case Study",
    },
    modal: {
      close: "Close",
      tabFinal: "Final Output",
      tabProcess: "Design Process",
      clientLabel: "Client / Program",
      roleLabel: "Role",
      scopeLabel: "Team & Timeline",
      summaryHeading: "Overview",
      processHeading: "Design Process",
      deliverablesHeading: "Final Deliverables & Outcome",
      zoomHint: "Click any visual to inspect in high resolution",
    },
    footer: {
      eyebrow: "HAVE A ROLE OR PROJECT IN MIND?",
      headline: "Reach out and let's talk.",
      subcopy: "Open to new opportunities and collaborations.",
      links: {
        email: "Email",
        cv: "CV / Resume",
        whatsapp: "WhatsApp",
        instagram: "Instagram",
        behance: "Behance",
        linkedin: "LinkedIn",
      },
      copyright: "© 2026 Rizqi Addy Wicaksono",
    },
  },
  id: {
    nav: {
      work: "Karya",
      contact: "Kontak",
      cta: "Hubungi Saya",
    },
    hero: {
      eyebrow: "PORTOFOLIO 2026 · GRAPHIC & SOCIAL MEDIA DESIGNER",
      availability: "Terbuka untuk peluang baru",
      headline: "Tepat Secara Visual, Efektif Secara Fungsi.",
      subheadline:
        "Studi kasus terpilih seputar sistem visual merek, kampanye media sosial, dan desain kolateral lintas format.",
    },
    works: {
      sectionTitle: "Karya Terpilih",
      roleLabel: "Peran",
      outcomeLabel: "Hasil",
      viewCaseStudy: "Lihat Studi Kasus",
    },
    modal: {
      close: "Tutup",
      tabFinal: "Hasil Akhir",
      tabProcess: "Proses Desain",
      clientLabel: "Klien / Program",
      roleLabel: "Peran",
      scopeLabel: "Tim & Durasi",
      summaryHeading: "Ringkasan",
      processHeading: "Proses Desain",
      deliverablesHeading: "Hasil Akhir & Dampak",
      zoomHint: "Klik gambar mana saja untuk memperbesar detail",
    },
    footer: {
      eyebrow: "PUNYA PERAN ATAU PROYEK YANG COCOK?",
      headline: "Mari berdiskusi.",
      subcopy: "Terbuka untuk peluang kerja maupun kolaborasi proyek.",
      links: {
        email: "Email",
        cv: "CV / Resume",
        whatsapp: "WhatsApp",
        instagram: "Instagram",
        behance: "Behance",
        linkedin: "LinkedIn",
      },
      copyright: "© 2026 Rizqi Addy Wicaksono",
    },
  },
} as const;
