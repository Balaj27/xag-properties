"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ActionLink } from "@/components/ui/action";
import type { Service } from "@/data/services";
import styles from "./services-showcase.module.css";

export function ServicesShowcase({
  services,
}: {
  services: readonly Service[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string>(services[0].id);
  const [revealed, setRevealed] = useState<Set<string>>(() => new Set());
  const [motionReady, setMotionReady] = useState(false);

  useEffect(() => {
    const link = sectionRef.current?.querySelector<HTMLElement>(
      `[data-service-link="${active}"]`,
    );
    const nav = link?.parentElement;
    if (!link || !nav || nav.scrollWidth <= nav.clientWidth) return;
    const bounds = nav.getBoundingClientRect();
    const target = link.getBoundingClientRect();
    if (target.left < bounds.left || target.right > bounds.right) {
      nav.scrollTo({
        left: nav.scrollLeft + target.left - bounds.left,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
  }, [active]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const cards = Array.from(
      section.querySelectorAll<HTMLElement>("[data-service]"),
    );
    let frame = 0;
    function updateActive() {
      frame = 0;
      const activationLine = Math.min(240, window.innerHeight * 0.3);
      let next = cards[0].id;
      for (const card of cards) {
        if (card.getBoundingClientRect().top <= activationLine) next = card.id;
      }
      setActive(next);
    }
    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateActive);
    }
    updateActive();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (!visible.length) return;
        setRevealed(
          (previous) =>
            new Set([...previous, ...visible.map((entry) => entry.target.id)]),
        );
        visible.forEach((entry) => observer.unobserve(entry.target));
      },
      { threshold: 0.08 },
    );
    cards.forEach((card) => observer.observe(card));
    setMotionReady(
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [services]);

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} xag-services`}
      data-active={active}
      data-motion-ready={motionReady}
      aria-labelledby="services-heading"
    >
      <div className="xag-section-inner">
        <header className={styles.intro}>
          <h2 id="services-heading">
            Everything you need,
            <br />
            all in one place
          </h2>
        </header>
        <div className={styles.layout}>
          <aside className={styles.navigation}>
            <span className={styles.eyebrow}>Services</span>
            <nav aria-label="Services" className={styles.links}>
              {services.map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.id}`}
                  aria-current={active === service.id ? "location" : undefined}
                  data-service-link={service.id}
                >
                  {service.label}
                </Link>
              ))}
            </nav>
          </aside>
          <div className={styles.cards}>
            {services.map((service) => (
              <article
                id={service.id}
                key={service.id}
                data-service
                data-revealed={revealed.has(service.id)}
                className={styles.card}
                aria-labelledby={`${service.id}-heading`}
              >
                <Link
                  className={styles.image}
                  href={`/services/${service.id}`}
                  aria-label={`Explore ${service.title}`}
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    width={1280}
                    height={720}
                    sizes="(max-width: 767px) calc(100vw - 40px), 58vw"
                  />
                </Link>
                <div className={styles.body}>
                  <h3 id={`${service.id}-heading`}>
                    <Link href={`/services/${service.id}`}>
                      {service.title}
                    </Link>
                  </h3>
                  <p>{service.description}</p>
                  <ActionLink href={`/services/${service.id}`}>
                    Learn more
                  </ActionLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
