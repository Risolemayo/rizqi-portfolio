import { useLanguage } from "@/hooks/use-language";

export function Hero() {
  const { hero } = useLanguage().t;

  return (
    <section id="top" className="border-b border-hairline">
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-10 md:px-10 md:pb-32 md:pt-14">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-hairline pb-5">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-secondary">
            {hero.eyebrow}
          </p>
          <p className="inline-flex items-center gap-2 rounded-xs border border-hairline bg-surface px-2.5 py-1 text-xs font-medium text-ink">
            <span aria-hidden="true" className="size-2 rounded-full bg-accent-fill" />
            {hero.availability}
          </p>
        </div>

        <div className="grid gap-y-10 pt-14 md:grid-cols-12 md:gap-x-8 md:pt-24">
          <h1 className="font-serif text-[3.25rem] leading-[0.98] tracking-[-0.015em] text-ink text-balance sm:text-7xl md:col-span-12 md:text-8xl lg:text-[7.5rem]">
            {hero.headline}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-ink-secondary md:col-span-7 md:col-start-6 md:text-xl">
            {hero.subheadline}
          </p>
        </div>
      </div>
    </section>
  );
}
