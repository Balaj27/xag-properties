"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "@/components/pages/home/testimonials.module.css";

export function ReviewRail({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pauseUntil = useRef(0);

  function move(direction: number, automatic = false) {
    const track = ref.current;
    if (!track?.firstElementChild) return;
    const step =
      track.firstElementChild.getBoundingClientRect().width +
      Number.parseFloat(getComputedStyle(track).columnGap);
    const end = track.scrollWidth - track.clientWidth;
    if (end <= 1) return;
    const looping = automatic && track.scrollLeft >= end - 2;
    track.scrollTo({
      left: looping
        ? 0
        : Math.max(
            0,
            Math.min(
              end,
              (Math.round(track.scrollLeft / step) + direction) * step,
            ),
          ),
      behavior:
        looping || matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
    });
  }

  useEffect(() => {
    const track = ref.current;
    if (!track) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(track);
    const timer = window.setInterval(() => {
      if (
        !visible ||
        document.hidden ||
        reducedMotion.matches ||
        Date.now() < pauseUntil.current ||
        track.matches(":hover") ||
        track.contains(document.activeElement) ||
        document.querySelector("[data-review-dialog][open]")
      )
        return;
      move(1, true);
    }, 5000);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <div
      id="google-review-cards"
      className={styles.track}
      ref={ref}
      role="region"
      aria-label="Google review cards"
      tabIndex={0}
      onPointerDown={() => {
        pauseUntil.current = Date.now() + 10000;
      }}
      onKeyDown={(event) => {
        if (
          event.target === event.currentTarget &&
          (event.key === "ArrowLeft" || event.key === "ArrowRight")
        ) {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      {children}
    </div>
  );
}
