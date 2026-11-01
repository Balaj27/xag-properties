"use client";
import { ActionButton } from "@/components/ui/action";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
  type HTMLAttributes,
} from "react";

const categories = [
  "All",
  "Market Insights",
  "Buying Guide",
  "Seller Tips",
  "Neighborhood Guide",
];
const FilterContext = createContext({
  selected: "All",
  select: (_category: string) => {},
});

export function BlogFilterProvider({ children }: { children: ReactNode }) {
  const [selected, select] = useState("All");
  return (
    <FilterContext.Provider value={{ selected, select }}>
      {children}
    </FilterContext.Provider>
  );
}

export function FilterableBlogCard({
  category,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement> & { category: string }) {
  const { selected } = useContext(FilterContext);
  return (
    <div
      {...props}
      data-blog-category={category}
      hidden={selected !== "All" && selected !== category}
    >
      {children}
    </div>
  );
}

export function BlogFilters({
  className,
  categories: available = categories.slice(1),
}: {
  className?: string;
  categories?: string[];
}) {
  const { selected, select } = useContext(FilterContext);
  return (
    <div
      className={`${className ?? ""} blog-filters`}
      role="group"
      aria-label="Filter articles"
    >
      {["All", ...available].map((category) => (
        <ActionButton
          key={category}
          aria-pressed={selected === category}
          onClick={() => select(category)}
        >
          {category}
        </ActionButton>
      ))}
    </div>
  );
}

export function LoadMore({ children }: { children: ReactNode }) {
  const [done, setDone] = useState(false);
  return (
    <>
      {!done && (
        <ActionButton type="button" onClick={() => setDone(true)}>
          {children}
        </ActionButton>
      )}
      {done && (
        <p role="status" className="load-more-notice">
          You’re viewing all articles included in this template.
        </p>
      )}
    </>
  );
}
