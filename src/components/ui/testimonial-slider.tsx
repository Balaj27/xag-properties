"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { testimonials } from "@/data/testimonials";

const TestimonialContext = createContext({
  index: 0,
  change: (_step: number) => {},
});

export function TestimonialProvider({ children }: { children: ReactNode }) {
  const [index, setIndex] = useState(0);
  return (
    <TestimonialContext.Provider
      value={{
        index,
        change: (step) =>
          setIndex(
            (current) =>
              (current + step + testimonials.length) % testimonials.length,
          ),
      }}
    >
      {children}
    </TestimonialContext.Provider>
  );
}

export function TestimonialText({
  field,
}: {
  field: "quote" | "name" | "description";
}) {
  const { index } = useContext(TestimonialContext);
  return (
    <span aria-live={field === "quote" ? "polite" : undefined}>
      {testimonials[index][field]}
    </span>
  );
}

export function TestimonialButton({
  direction,
  children,
  className,
}: {
  direction: "previous" | "next";
  children: ReactNode;
  className?: string;
}) {
  const { change } = useContext(TestimonialContext);
  return (
    <button
      type="button"
      className={`${className ?? ""} carousel-button`}
      aria-label={`${direction === "previous" ? "Previous" : "Next"} testimonial`}
      onClick={() => change(direction === "previous" ? -1 : 1)}
    >
      {children}
    </button>
  );
}
