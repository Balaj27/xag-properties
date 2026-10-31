import type { CSSProperties } from "react";

/** Retains Framer's design tokens alongside standard React CSS properties. */
export function templateStyle(
  style: Record<string, string | number>,
): CSSProperties {
  return style as CSSProperties;
}
