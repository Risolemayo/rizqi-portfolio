/**
 * Site constants that are not part of the fixed translations.ts / projects.ts contract.
 * Anything the interface needs beyond that contract goes here, so those two files can be
 * replaced wholesale.
 */

import type { Lang } from "./translations";

export const SITE_NAME = "Rizqi Addy Wicaksono";
export const COPYRIGHT_YEAR = 2026;

export const DEFAULT_LANG: Lang = "en";
export const LANG_STORAGE_KEY = "portfolio-lang";

/** Order shown in the header toggle. */
export const LANGUAGES: readonly { code: Lang; label: string; name: string }[] = [
  { code: "id", label: "ID", name: "Bahasa Indonesia" },
  { code: "en", label: "EN", name: "English" },
];

/** Screen-reader names for controls that show only an icon. */
export const A11Y_LABELS: Record<
  Lang,
  { language: string; previousImage: string; nextImage: string }
> = {
  en: { language: "Language", previousImage: "Previous image", nextImage: "Next image" },
  id: { language: "Bahasa", previousImage: "Gambar sebelumnya", nextImage: "Gambar berikutnya" },
};
