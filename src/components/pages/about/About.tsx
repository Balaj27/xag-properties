"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./origin.module.css";
import { principal } from "@/data/team";

const paragraphs = [
  "Our approach starts with a simple belief: commercial real estate works best when people understand both the opportunity and the market around it. At XAG Properties, we bring local knowledge and a practical perspective to every conversation. We take the time to understand your goals, look closely at each property, and build a clear plan for what comes next. From land and investment sales to leasing and tenant advisory, the details matter—and so does the relationship behind every decision.",
  "Houston and Southeast Texas are where we focus our attention. We work with owners, investors, tenants, and franchisees to connect their ambitions with the right real estate opportunities. Our approach combines thoughtful preparation, straightforward communication, and close involvement throughout the process. Whether you are finding your next business location, leasing a property, or planning an acquisition, we help you move forward with a clearer view of the possibilities.",
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const words = Array.from(
      section.querySelectorAll<HTMLElement>("[data-story-word]"),
    );
    const story = section.querySelector<HTMLElement>("[data-story-copy]");
    const reveals = Array.from(
      section.querySelectorAll<HTMLElement>("[data-story-reveal]"),
    );
    section.dataset.motionReady = String(!media.matches);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.revealed = "true";
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0, rootMargin: "0px 0px -12% 0px" },
    );
    reveals.forEach((element) => observer.observe(element));
    let frame = 0;
    function update() {
      frame = 0;
      if (!section) return;
      const height = window.innerHeight;
      section.dataset.motionReady = String(!media.matches);
      const storyBounds = story?.getBoundingClientRect();
      words.forEach((word) => {
        const bounds = word.getBoundingClientRect();
        const progress = Math.max(
          0,
          Math.min(
            1,
            (height * 0.91 -
              bounds.top -
              ((bounds.left - (storyBounds?.left ?? 0)) /
                (storyBounds?.width || 1)) *
                height *
                0.06) /
              (height * 0.24),
          ),
        );
        word.style.setProperty(
          "--word-opacity",
          String(media.matches ? 1 : 0.12 + progress * 0.88),
        );
      });
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    media.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      media.removeEventListener("change", schedule);
      observer.disconnect();
      delete section.dataset.motionReady;
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      className={styles.section}
      ref={sectionRef}
      aria-labelledby="origin-heading"
    >
      <div className={`xag-section-inner ${styles.layout}`}>
        <div className={styles.left}>
          <h2 id="origin-heading" className={styles.heading} data-story-reveal>
            The <br />
            Origin
          </h2>
          <div
            className={`${styles.building} ${styles.imageReveal}`}
            data-story-reveal
          >
            <Image
              src="/assets/6999797bcbe26172.webp"
              alt="Contemporary commercial building with warm metal details and mature trees"
              fill
              sizes="(max-width:767px) 100vw, 28vw"
            />
          </div>
        </div>
        <div className={styles.story} data-story-copy>
          {paragraphs.map((paragraph, i) => (
            <p key={i}>
              {paragraph.split(" ").map((word, j) => (
                <span key={j}>
                  <span className={styles.word} data-story-word>
                    {word}
                  </span>{" "}
                </span>
              ))}
            </p>
          ))}
          <div className={styles.signature} data-story-reveal>
            <span className={styles.name}>{principal.name}</span>
            <span>{principal.role}</span>
          </div>
        </div>
        <figure className={styles.team}>
          <div className={styles.imageReveal} data-story-reveal>
            <Image
              src="/assets/a5a4456c22d8899d.webp"
              alt="Sunlit architectural columns and glass frontage with a pedestrian walking past"
              width={2560}
              height={1600}
              sizes="(max-width:767px) 100vw, 28vw"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
