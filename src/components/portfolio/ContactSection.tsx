import { ArrowUpRight } from "lucide-react";

import { site, type ContactLink } from "@/data/site";

type Props = {
  links: readonly ContactLink[];
};

export function ContactSection({ links }: Props) {
  const year = 2026;

  return (
    <footer id="contact" aria-labelledby="contact-title">
      <div className="mx-auto max-w-6xl px-6 pt-20 md:px-10 md:pt-28">
        <div className="grid gap-y-6 md:grid-cols-12 md:gap-x-8">
          <h2
            id="contact-title"
            className="font-serif text-5xl leading-[1.02] text-ink text-balance md:col-span-7 md:text-7xl"
          >
            {site.contact.headline}
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-ink-secondary md:col-span-4 md:col-start-9 md:self-end">
            {site.contact.subcopy}
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xs border border-hairline bg-hairline sm:grid-cols-3 lg:grid-cols-6">
          {links.map((link) => {
            const ready = link.href !== "";
            return (
              <li key={link.id} className="bg-background">
                <a
                  href={ready ? link.href : "#contact"}
                  {...(ready && link.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group flex h-full min-h-24 flex-col justify-between gap-6 p-4 transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
                >
                  <span className="flex items-start justify-between gap-2 text-base font-medium text-ink">
                    {link.label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-ink-secondary transition-colors group-hover:text-accent-text"
                    />
                  </span>
                  <span className="text-xs text-ink-secondary">{link.hint}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-hairline py-6 text-xs text-ink-secondary">
          <p>
            © {year} {site.name}. {site.copyright}
          </p>
          <a href="#top" className="transition-colors hover:text-ink">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
