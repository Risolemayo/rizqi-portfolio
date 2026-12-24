import { ArrowUpRight } from "lucide-react";

import { COPYRIGHT_YEAR, SITE_NAME } from "@/data/site";
import { CONTACT_LINKS } from "@/data/translations";
import { useLanguage } from "@/hooks/use-language";
import { contactHref, type ContactId } from "@/lib/contact-href";

const ORDER: readonly ContactId[] = ["email", "cv", "whatsapp", "instagram", "behance", "linkedin"];

export function ContactSection() {
  const { footer } = useLanguage().t;

  return (
    <footer id="contact" aria-labelledby="contact-title">
      <div className="mx-auto max-w-6xl px-6 pt-20 md:px-10 md:pt-28">
        <p className="border-b border-hairline pb-5 text-xs font-medium uppercase tracking-[0.14em] text-ink-secondary">
          {footer.eyebrow}
        </p>
        <div className="mt-10 grid gap-y-6 md:grid-cols-12 md:gap-x-8">
          <h2
            id="contact-title"
            className="font-serif text-5xl leading-[1.02] text-ink text-balance md:col-span-7 md:text-7xl"
          >
            {footer.headline}
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-ink-secondary md:col-span-4 md:col-start-9 md:self-end">
            {footer.subcopy}
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xs border border-hairline bg-hairline sm:grid-cols-3 lg:grid-cols-6">
          {ORDER.map((id) => {
            const href = contactHref(id, CONTACT_LINKS[id]);
            const external = href !== "" && id !== "email";
            return (
              <li key={id} className="bg-background">
                <a
                  href={href === "" ? "#contact" : href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group flex h-full min-h-20 items-start justify-between gap-2 p-4 text-base font-medium text-ink transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
                >
                  {footer.links[id]}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-ink-secondary transition-colors group-hover:text-accent-text"
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <p className="mt-20 border-t border-hairline py-6 text-xs text-ink-secondary">
          © {COPYRIGHT_YEAR} {SITE_NAME}. {footer.copyright}
        </p>
      </div>
    </footer>
  );
}
