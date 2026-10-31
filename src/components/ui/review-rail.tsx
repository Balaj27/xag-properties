"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "@/components/pages/home/testimonials.module.css";

export function ReviewRail({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  useEffect(() => {
    const track = ref.current;
    if (!track) return;
    const update = () =>
      setEdges({
        start: track.scrollLeft < 2,
        end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 2,
      });
    update();
    track.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => {
      track.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);
  function move(direction: number) {
    const track = ref.current;
    if (!track || !track.firstElementChild) return;
    const step =
      track.firstElementChild.getBoundingClientRect().width +
      parseFloat(getComputedStyle(track).columnGap);
    track.scrollTo({
      left: (Math.round(track.scrollLeft / step) + direction) * step,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <div>
      <div className={styles.railHeader}>
        <p>Reviews rated 4 stars and above</p>
        <div className={styles.controls}>
          <button
            type="button"
            aria-label="Previous reviews"
            aria-controls="google-review-cards"
            disabled={edges.start}
            onClick={() => move(-1)}
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path d="m15 5-7 7 7 7" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next reviews"
            aria-controls="google-review-cards"
            disabled={edges.end}
            onClick={() => move(1)}
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
      </div>
      <div
        id="google-review-cards"
        className={styles.track}
        ref={ref}
        role="region"
        aria-label="Google review cards"
        tabIndex={0}
        onKeyDown={(e) => {
          if (
            e.target === e.currentTarget &&
            (e.key === "ArrowLeft" || e.key === "ArrowRight")
          ) {
            e.preventDefault();
            move(e.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        {children}
      </div>
    </div>
  );
}
