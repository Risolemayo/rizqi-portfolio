import { useEffect, useRef, type RefObject } from "react";

type Options = {
  /** Only the topmost overlay is active; the others ignore keys. */
  active: boolean;
  onClose: () => void;
  onKeyDown?: (event: KeyboardEvent) => void;
};

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Escape to close, focus kept inside, focus returned to the opener on close. */
export function useOverlay(ref: RefObject<HTMLElement | null>, options: Options) {
  const latest = useRef(options);
  useEffect(() => {
    latest.current = options;
  });

  useEffect(() => {
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const node = ref.current;
    (node?.querySelector<HTMLElement>("[data-autofocus]") ?? node)?.focus();
    return () => opener?.focus();
  }, [ref]);

  useEffect(() => {
    function handle(event: KeyboardEvent) {
      const { active, onClose, onKeyDown } = latest.current;
      if (!active) return;

      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      const node = ref.current;
      if (event.key === "Tab" && node) {
        const items = Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE));
        const first = items[0];
        const last = items[items.length - 1];
        if (!first || !last) {
          event.preventDefault();
          return;
        }
        const current = document.activeElement;
        const outside = !node.contains(current);
        if (event.shiftKey && (current === first || outside)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (current === last || outside)) {
          event.preventDefault();
          first.focus();
        }
        return;
      }

      onKeyDown?.(event);
    }

    document.addEventListener("keydown", handle);
    return () => document.removeEventListener("keydown", handle);
  }, [ref]);
}

/** Stops the page behind an overlay from scrolling, without a layout jump. */
export function useBodyScrollLock() {
  useEffect(() => {
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, []);
}
