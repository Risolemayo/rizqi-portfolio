import { LANGUAGES, type Language } from "@/data/site";
import { cn } from "@/lib/utils";

type Props = {
  value: Language;
  onChange: (language: Language) => void;
};

export function LanguageToggle({ value, onChange }: Props) {
  return (
    <div
      role="group"
      aria-label="Language"
      className="flex shrink-0 items-stretch rounded-xs border border-hairline text-xs font-medium tracking-wide"
    >
      {LANGUAGES.map((language, index) => {
        const active = language.code === value;
        return (
          <button
            key={language.code}
            type="button"
            aria-pressed={active}
            aria-label={language.name}
            onClick={() => onChange(language.code)}
            className={cn(
              "px-2.5 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
              index > 0 && "border-l border-hairline",
              active ? "bg-ink text-background" : "text-ink-secondary hover:text-ink",
            )}
          >
            {language.label}
          </button>
        );
      })}
    </div>
  );
}
