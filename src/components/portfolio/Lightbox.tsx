import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";

import { useOverlay } from "@/hooks/use-overlay";
import { cn } from "@/lib/utils";

export type LightboxImage = { src: string; caption: string };

type Props = {
  title: string;
  images: readonly LightboxImage[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
  labels: { close: string; previous: string; next: string; zoomHint: string };
};

const controlClass =
  "flex size-10 shrink-0 items-center justify-center rounded-xs border border-overlay-ink/30 text-overlay-ink transition-colors hover:border-overlay-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-overlay-ink";

export function Lightbox({ title, images, index, onIndexChange, onClose, labels }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const count = images.length;
  const current = images[index];

  function step(delta: number) {
    if (count < 2) return;
    onIndexChange((index + delta + count) % count);
  }

  useOverlay(rootRef, {
    active: true,
    onClose,
    onKeyDown: (event) => {
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    },
  });

  if (!current) return null;

  const pad = (value: number) => String(value).padStart(2, "0");

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={current.caption || title}
      tabIndex={-1}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex flex-col bg-overlay text-overlay-ink outline-hidden duration-200 animate-in fade-in motion-reduce:animate-none"
    >
      <div className="flex shrink-0 items-center justify-between gap-4 p-4">
        <p className="text-xs tabular-nums" aria-live="polite">
          {pad(index + 1)} / {pad(count)}
        </p>
        <button
          type="button"
          data-autofocus=""
          aria-label={labels.close}
          onClick={(event) => {
            event.stopPropagation();
            onClose();
          }}
          className={controlClass}
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      </div>

      <div className="relative min-h-0 flex-1">
        <Stage key={`${index}-${current.src}`} image={current} zoomHint={labels.zoomHint} />

        {count > 1 ? (
          <>
            <button
              type="button"
              aria-label={labels.previous}
              onClick={(event) => {
                event.stopPropagation();
                step(-1);
              }}
              className={cn(controlClass, "absolute left-4 top-1/2 -translate-y-1/2 bg-overlay")}
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
            </button>
            <button
              type="button"
              aria-label={labels.next}
              onClick={(event) => {
                event.stopPropagation();
                step(1);
              }}
              className={cn(controlClass, "absolute right-4 top-1/2 -translate-y-1/2 bg-overlay")}
            >
              <ChevronRight aria-hidden="true" className="size-4" />
            </button>
          </>
        ) : null}
      </div>

      <div className="shrink-0 px-4 py-4 text-center">
        {current.caption ? <p className="text-sm">{current.caption}</p> : null}
        <p className="mt-1 text-xs opacity-70">{labels.zoomHint}</p>
      </div>
    </div>
  );
}

/** One image: fits the viewport at 1x, doubles and scrolls at 2x. Remounted per image. */
function Stage({ image, zoomHint }: { image: LightboxImage; zoomHint: string }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(image.src === "");
  const [zoom, setZoom] = useState<{ width: number; height: number } | null>(null);

  // Keep the middle of the image in view when the zoom changes.
  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    el.scrollTop = (el.scrollHeight - el.clientHeight) / 2;
  }, [zoom]);

  function toggle() {
    const img = imgRef.current;
    if (!img) return;
    setZoom(zoom ? null : { width: img.clientWidth * 2, height: img.clientHeight * 2 });
  }

  return (
    <div ref={scrollRef} className="absolute inset-0 flex overflow-auto px-4 sm:px-20">
      {failed ? (
        <div
          role="img"
          aria-label={image.caption}
          data-missing-image=""
          onClick={(event) => event.stopPropagation()}
          className="m-auto flex aspect-[4/3] w-full max-w-2xl items-end bg-surface p-4"
        >
          <span className="text-xs leading-snug break-all text-ink-secondary">
            {image.src || "—"}
          </span>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={image.src}
          alt=""
          role="button"
          tabIndex={0}
          aria-pressed={zoom !== null}
          aria-label={image.caption ? `${image.caption} — ${zoomHint}` : zoomHint}
          data-zoom={zoom ? "2" : "1"}
          onError={() => setFailed(true)}
          onClick={(event) => {
            event.stopPropagation();
            toggle();
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              toggle();
            }
          }}
          style={zoom ?? undefined}
          className={cn(
            "m-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-overlay-ink",
            zoom
              ? "max-w-none shrink-0 cursor-zoom-out"
              : "max-h-full max-w-full cursor-zoom-in object-contain",
          )}
        />
      )}
    </div>
  );
}
