"use client";
import { ArrowIcon } from "@/components/ui/arrow-icon";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./property-detail.module.css";

export function PropertyGallery({
  title,
  images,
}: {
  title: string;
  images: string[];
}) {
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [canBack, setCanBack] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const isOpen = active !== null;
  function updateControls() {
    const element = track.current;
    if (!element) return;
    setCanBack(element.scrollLeft > 2);
    setCanNext(
      element.scrollLeft + element.clientWidth < element.scrollWidth - 2,
    );
  }
  useEffect(() => {
    if (!track.current) return;
    const observer = new ResizeObserver(updateControls);
    observer.observe(track.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!isOpen || !dialog.current) return;
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);
  function scroll(direction: number) {
    const element = track.current;
    if (!element?.firstElementChild) return;
    element.scrollBy({
      left:
        direction *
        (element.firstElementChild.getBoundingClientRect().width +
          Number.parseFloat(getComputedStyle(element).gap)),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  function next(direction: number) {
    setActive((index) =>
      index === null
        ? null
        : (index + direction + images.length) % images.length,
    );
  }
  return (
    <section className={styles.gallery} aria-labelledby="gallery-heading">
      <div className="xag-section-inner">
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.eyebrow}>A closer look</span>
            <h2 id="gallery-heading">Gallery</h2>
          </div>
          <div className={styles.galleryControls}>
            <button
              type="button"
              aria-label="Previous gallery photos"
              disabled={!canBack}
              onClick={() => scroll(-1)}
            >
              <ArrowIcon direction="left" />
            </button>
            <button
              type="button"
              aria-label="Next gallery photos"
              disabled={!canNext}
              onClick={() => scroll(1)}
            >
              <ArrowIcon direction="right" />
            </button>
          </div>
        </div>
        <div
          ref={track}
          className={styles.galleryTrack}
          onScroll={updateControls}
        >
          {images.map((image, index) => (
            <button
              type="button"
              key={image}
              className={styles.galleryPhoto}
              aria-label={`Open photo ${index + 1} of ${title}`}
              onClick={() => setActive(index)}
            >
              <Image
                src={image}
                alt={`${title}, view ${index + 1}`}
                width={800}
                height={1000}
                sizes="(max-width:767px) 80vw, 33vw"
              />
              <span aria-hidden="true">
                <ArrowIcon />
              </span>
            </button>
          ))}
        </div>
      </div>
      <dialog
        ref={dialog}
        className={styles.lightbox}
        aria-label={`${title} photo gallery`}
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setActive(null);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            next(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            next(-1);
          }
        }}
      >
        <button
          type="button"
          className={styles.lightboxClose}
          aria-label="Close photo gallery"
          onClick={() => setActive(null)}
        >
          ×
        </button>
        {active !== null && (
          <>
            <div className={styles.lightboxTop}>
              <span>{title}</span>
              <span aria-live="polite">
                {active + 1} / {images.length}
              </span>
            </div>
            <div className={styles.lightboxStage}>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => next(-1)}
              >
                <ArrowIcon direction="left" />
              </button>
              <Image
                src={images[active]}
                alt={`${title}, view ${active + 1}`}
                width={1800}
                height={1200}
                sizes="90vw"
              />
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => next(1)}
              >
                <ArrowIcon direction="right" />
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
