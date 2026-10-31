"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";

const CarouselContext = createContext({
  track: { current: null } as { current: HTMLDivElement | null },
  atStart: true,
  atEnd: false,
});

function moveOneCard(element: HTMLDivElement, direction: number) {
  const firstCard = element.firstElementChild;
  if (!firstCard) return;
  const gap = Number.parseFloat(getComputedStyle(element).columnGap) || 0;
  const step = firstCard.getBoundingClientRect().width + gap;
  const index = Math.round(element.scrollLeft / step);
  element.scrollTo({
    left: (index + direction) * step,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}

export function CarouselProvider({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [bounds, setBounds] = useState({ atStart: true, atEnd: false });
  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const update = () =>
      setBounds({
        atStart: element.scrollLeft < 2,
        atEnd:
          element.scrollLeft + element.clientWidth >= element.scrollWidth - 2,
      });
    update();
    element.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => {
      element.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);
  return (
    <CarouselContext.Provider value={{ track, ...bounds }}>
      {children}
    </CarouselContext.Provider>
  );
}

export function CarouselTrack({
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const { track } = useContext(CarouselContext);
  return (
    <div
      {...props}
      ref={track}
      role="region"
      aria-label="Featured properties"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          moveOneCard(event.currentTarget, event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      {children}
    </div>
  );
}

export function CarouselButton({
  direction,
  children,
  className,
}: {
  direction: "previous" | "next";
  children: ReactNode;
  className?: string;
}) {
  const { track, atStart, atEnd } = useContext(CarouselContext);
  const disabled = direction === "previous" ? atStart : atEnd;
  return (
    <button
      type="button"
      className={`${className ?? ""} carousel-button`}
      disabled={disabled}
      aria-label={`${direction === "previous" ? "Previous" : "Next"} properties`}
      onClick={() => {
        const element = track.current;
        if (element) moveOneCard(element, direction === "previous" ? -1 : 1);
      }}
    >
      {children}
    </button>
  );
}
