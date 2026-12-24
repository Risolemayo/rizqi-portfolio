/**
 * Case studies. The file name, export names and keys are a fixed contract: replace values only.
 * Image paths are served from public/, so "/images/x/cover.jpg" is the file
 * public/images/x/cover.jpg. A missing file shows a placeholder frame with its path.
 */

export interface LocalizedText {
  en: string;
  id: string;
}

export interface ProjectImage {
  src: string;
  caption: LocalizedText;
}

export interface ProcessStep {
  title: LocalizedText;
  description: LocalizedText;
  image?: string;
  caption?: LocalizedText;
}

export interface Project {
  id: string;
  index: string;
  year: string;
  client: string;
  category: LocalizedText;
  title: string;
  cardSummary: LocalizedText;
  cardRole: LocalizedText;
  cardOutcome: LocalizedText;
  coverImage: string;
  roleTitle: LocalizedText;
  roleMeta: LocalizedText;
  roleDescription: LocalizedText;
  summary: LocalizedText;
  processSteps: ProcessStep[];
  finalDeliverables: LocalizedText;
  finalImages: ProjectImage[];
}

/** Sample entries. Replace with the real projects. */
export const PROJECTS: Project[] = [
  {
    id: "social-campaign",
    index: "01",
    year: "2026",
    client: "Sample Client A",
    category: { en: "Social Media", id: "Media Sosial" },
    title: "Campaign System for a Product Launch",
    cardSummary: {
      en: "A modular template set for feed, story and carousel formats that keeps a launch campaign consistent for weeks.",
      id: "Satu set templat modular untuk feed, story, dan carousel yang menjaga kampanye peluncuran tetap konsisten selama berminggu-minggu.",
    },
    cardRole: {
      en: "Art direction, content design",
      id: "Arahan artistik, desain konten",
    },
    cardOutcome: {
      en: "Sample — add the real result here",
      id: "Contoh — isi hasil sebenarnya di sini",
    },
    coverImage: "/images/social-campaign/cover.jpg",
    roleTitle: { en: "Lead Designer", id: "Desainer Utama" },
    roleMeta: { en: "Campaign system · 6 weeks", id: "Sistem kampanye · 6 minggu" },
    roleDescription: {
      en: "I owned the visual direction from the first moodboard to the final export presets, working with one copywriter and the client's marketing lead.",
      id: "Saya memegang arah visual dari moodboard pertama hingga preset ekspor akhir, bekerja bersama satu copywriter dan kepala pemasaran klien.",
    },
    summary: {
      en: "The launch needed more than thirty posts across three formats in six weeks. Instead of designing each one from scratch, I built a small system of grids, type rules and colour pairings that the team could fill in quickly without the feed drifting apart.",
      id: "Peluncuran ini membutuhkan lebih dari tiga puluh unggahan dalam tiga format selama enam minggu. Alih-alih mendesain satu per satu dari nol, saya membangun sistem kecil berisi grid, aturan tipografi, dan pasangan warna yang bisa diisi tim dengan cepat tanpa membuat feed berantakan.",
    },
    processSteps: [
      {
        title: { en: "Audit and content map", id: "Audit dan peta konten" },
        description: {
          en: "Reviewed the existing feed, grouped planned posts by purpose, and reduced them to five repeatable content types.",
          id: "Meninjau feed yang ada, mengelompokkan rencana unggahan berdasarkan tujuan, lalu merangkumnya menjadi lima jenis konten yang bisa diulang.",
        },
        image: "/images/social-campaign/process-01.jpg",
        caption: {
          en: "Content map with the five post types",
          id: "Peta konten dengan lima jenis unggahan",
        },
      },
      {
        title: { en: "Grid and type system", id: "Sistem grid dan tipografi" },
        description: {
          en: "Defined one 12-column grid that works at 1:1, 4:5 and 9:16, with fixed positions for headline, product and call to action.",
          id: "Menetapkan satu grid 12 kolom yang bekerja di rasio 1:1, 4:5, dan 9:16, dengan posisi tetap untuk judul, produk, dan ajakan bertindak.",
        },
        image: "/images/social-campaign/process-02.jpg",
        caption: {
          en: "The shared grid across three ratios",
          id: "Grid yang sama di tiga rasio",
        },
      },
      {
        title: { en: "Template handover", id: "Serah terima templat" },
        description: {
          en: "Packaged the templates with naming rules and a one-page guide so the team could produce new posts without design support.",
          id: "Mengemas templat beserta aturan penamaan dan panduan satu halaman agar tim bisa membuat unggahan baru tanpa bantuan desainer.",
        },
      },
    ],
    finalDeliverables: {
      en: "12 feed templates, 8 story templates, 3 carousel frameworks, export presets and a one-page usage guide.",
      id: "12 templat feed, 8 templat story, 3 kerangka carousel, preset ekspor, dan panduan penggunaan satu halaman.",
    },
    finalImages: [
      {
        src: "/images/social-campaign/final-01.jpg",
        caption: { en: "Launch-week feed posts", id: "Unggahan feed minggu peluncuran" },
      },
      {
        src: "/images/social-campaign/final-02.jpg",
        caption: { en: "Story sequence", id: "Rangkaian story" },
      },
      {
        src: "/images/social-campaign/final-03.jpg",
        caption: { en: "Carousel framework", id: "Kerangka carousel" },
      },
      {
        src: "/images/social-campaign/final-04.jpg",
        caption: { en: "Nine-post grid overview", id: "Tampilan grid sembilan unggahan" },
      },
    ],
  },
  {
    id: "brand-identity",
    index: "02",
    year: "2025",
    client: "Sample Client B",
    category: { en: "Brand Identity", id: "Identitas Merek" },
    title: "Visual Identity for a Local Brand",
    cardSummary: {
      en: "Logo, colour, type and a compact guideline that a small team can apply without a designer in the room.",
      id: "Logo, warna, tipografi, dan panduan ringkas yang bisa diterapkan tim kecil tanpa desainer di ruangan.",
    },
    cardRole: {
      en: "Identity design, guidelines",
      id: "Desain identitas, panduan",
    },
    cardOutcome: {
      en: "Sample — add the real result here",
      id: "Contoh — isi hasil sebenarnya di sini",
    },
    coverImage: "/images/brand-identity/cover.jpg",
    roleTitle: { en: "Brand Designer", id: "Desainer Merek" },
    roleMeta: { en: "Identity and guidelines · 4 weeks", id: "Identitas dan panduan · 4 minggu" },
    roleDescription: {
      en: "I worked directly with the founder, from the first conversation about what the brand should feel like to the final guideline file.",
      id: "Saya bekerja langsung dengan pendiri, dari percakapan pertama tentang kesan yang ingin dibangun hingga berkas panduan akhir.",
    },
    summary: {
      en: "A growing local brand had a logo but no rules around it, so every printed and posted piece looked slightly different. I redrew the mark, set a restrained palette and type pairing, and documented the essentials in a guideline short enough to be read.",
      id: "Sebuah merek lokal yang sedang tumbuh punya logo tetapi tanpa aturan, sehingga setiap materi cetak dan unggahan tampak sedikit berbeda. Saya menggambar ulang logonya, menetapkan palet dan pasangan huruf yang terkendali, lalu mendokumentasikan hal pentingnya dalam panduan yang cukup singkat untuk benar-benar dibaca.",
    },
    processSteps: [
      {
        title: { en: "Discovery", id: "Penggalian" },
        description: {
          en: "Collected every existing use of the brand and listed where it broke down: small sizes, dark backgrounds and packaging.",
          id: "Mengumpulkan semua penggunaan merek yang ada dan mencatat di mana ia gagal: ukuran kecil, latar gelap, dan kemasan.",
        },
      },
      {
        title: { en: "Mark refinement", id: "Penyempurnaan logo" },
        description: {
          en: "Redrew the mark on a simple geometric grid and tested it from 16 pixels up to signage scale.",
          id: "Menggambar ulang logo di atas grid geometris sederhana dan mengujinya dari 16 piksel hingga skala papan nama.",
        },
        image: "/images/brand-identity/process-01.jpg",
        caption: { en: "Construction grid for the mark", id: "Grid konstruksi logo" },
      },
      {
        title: { en: "Guideline", id: "Panduan" },
        description: {
          en: "Wrote a twelve-page guideline covering logo use, colour, type and three worked examples.",
          id: "Menyusun panduan dua belas halaman tentang penggunaan logo, warna, tipografi, dan tiga contoh penerapan.",
        },
        image: "/images/brand-identity/process-02.jpg",
        caption: { en: "Guideline spreads", id: "Halaman panduan" },
      },
    ],
    finalDeliverables: {
      en: "Primary and secondary logo, colour palette, type pairing, packaging label and a twelve-page brand guideline.",
      id: "Logo utama dan sekunder, palet warna, pasangan huruf, label kemasan, dan panduan merek dua belas halaman.",
    },
    finalImages: [
      {
        src: "/images/brand-identity/final-01.jpg",
        caption: { en: "Logo system", id: "Sistem logo" },
      },
      {
        src: "/images/brand-identity/final-02.jpg",
        caption: { en: "Colour and type", id: "Warna dan tipografi" },
      },
      {
        src: "/images/brand-identity/final-03.jpg",
        caption: { en: "Packaging application", id: "Penerapan pada kemasan" },
      },
    ],
  },
  {
    id: "editorial-content",
    index: "03",
    year: "2025",
    client: "Sample Client C",
    category: { en: "Content Design", id: "Desain Konten" },
    title: "Monthly Editorial Content Series",
    cardSummary: {
      en: "A recurring content format with a fixed grid and flexible storytelling, built for fast monthly production.",
      id: "Format konten berkala dengan grid tetap dan penceritaan yang fleksibel, dibuat untuk produksi bulanan yang cepat.",
    },
    cardRole: {
      en: "Layout, illustration, copy support",
      id: "Tata letak, ilustrasi, dukungan naskah",
    },
    cardOutcome: {
      en: "Sample — add the real result here",
      id: "Contoh — isi hasil sebenarnya di sini",
    },
    coverImage: "/images/editorial-content/cover.jpg",
    roleTitle: { en: "Content Designer", id: "Desainer Konten" },
    roleMeta: { en: "Monthly series · ongoing", id: "Seri bulanan · berjalan" },
    roleDescription: {
      en: "I designed the format and produce each issue, shaping the story with the editor before any layout starts.",
      id: "Saya merancang formatnya dan memproduksi setiap edisi, membentuk cerita bersama editor sebelum tata letak dimulai.",
    },
    summary: {
      en: "The series turns one topic a month into a ten-slide carousel. A fixed cover, a consistent slide rhythm and a small illustration set keep it recognisable while each issue still tells its own story.",
      id: "Seri ini mengubah satu topik setiap bulan menjadi carousel sepuluh slide. Sampul yang tetap, ritme slide yang konsisten, dan satu set ilustrasi kecil membuatnya mudah dikenali sementara tiap edisi tetap punya ceritanya sendiri.",
    },
    processSteps: [
      {
        title: { en: "Story outline", id: "Kerangka cerita" },
        description: {
          en: "Each issue starts as a ten-line outline, one line per slide, agreed with the editor.",
          id: "Setiap edisi dimulai dari kerangka sepuluh baris, satu baris per slide, yang disepakati bersama editor.",
        },
        image: "/images/editorial-content/process-01.jpg",
        caption: { en: "Slide-by-slide outline", id: "Kerangka per slide" },
      },
      {
        title: { en: "Layout", id: "Tata letak" },
        description: {
          en: "The outline is set on the series grid, with four slide types covering every case.",
          id: "Kerangka dituangkan ke grid seri, dengan empat jenis slide yang mencakup semua kebutuhan.",
        },
      },
      {
        title: { en: "Illustration and finish", id: "Ilustrasi dan penyelesaian" },
        description: {
          en: "Spot illustrations are drawn in the shared style, then the issue is checked on a phone before export.",
          id: "Ilustrasi pendukung digambar dengan gaya yang sama, lalu edisi diperiksa di ponsel sebelum diekspor.",
        },
        image: "/images/editorial-content/process-02.jpg",
        caption: { en: "Illustration set", id: "Set ilustrasi" },
      },
    ],
    finalDeliverables: {
      en: "A ten-slide carousel format, four slide templates, a spot illustration set and a production checklist.",
      id: "Format carousel sepuluh slide, empat templat slide, satu set ilustrasi pendukung, dan daftar periksa produksi.",
    },
    finalImages: [
      {
        src: "/images/editorial-content/final-01.jpg",
        caption: { en: "Series covers", id: "Sampul seri" },
      },
      {
        src: "/images/editorial-content/final-02.jpg",
        caption: { en: "Inside slides", id: "Slide bagian dalam" },
      },
    ],
  },
];
