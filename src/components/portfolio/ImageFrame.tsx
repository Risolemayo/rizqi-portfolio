import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type Props = {
  src: string;
  alt: string;
  /** "cover" fills its parent; "natural" keeps the image's own proportions. */
  fit?: "cover" | "natural";
  className?: string;
};

/** An image that falls back to a surface frame naming the expected file when it is missing. */
export function ImageFrame({ src, alt, fit = "natural", className }: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(src === "");

  // A server-rendered image can fail before the page is interactive, when onError is not heard yet.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        data-missing-image=""
        className={cn(
          "flex items-end bg-surface p-4",
          fit === "cover" ? "size-full" : "aspect-[4/3] w-full",
          className,
        )}
      >
        <span className="text-xs leading-snug break-all text-ink-secondary">{src || "—"}</span>
      </div>
    );
  }

  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={cn(
        "bg-surface",
        fit === "cover" ? "size-full object-cover" : "h-auto w-full",
        className,
      )}
    />
  );
}
