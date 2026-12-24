import type { CONTACT_LINKS } from "@/data/translations";

export type ContactId = keyof typeof CONTACT_LINKS;

/** Turns a value from CONTACT_LINKS into a link target. Empty stays empty. */
export function contactHref(id: ContactId, value: string): string {
  const trimmed = value.trim();
  if (trimmed === "") return "";
  if (id === "email") return trimmed.startsWith("mailto:") ? trimmed : `mailto:${trimmed}`;
  if (id === "whatsapp" && !/^https?:\/\//i.test(trimmed)) {
    return `https://wa.me/${trimmed.replace(/\D/g, "")}`;
  }
  return trimmed;
}
