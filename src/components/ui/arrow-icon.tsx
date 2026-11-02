/** A line icon avoids platform-specific emoji rendering of Unicode arrows. */
export function ArrowIcon({
  direction = "up-right",
}: {
  direction?: "up-right" | "right" | "left";
}) {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={{
        display: "inline-block",
        verticalAlign: "-0.12em",
        flexShrink: 0,
      }}
    >
      <path
        d={
          direction === "left"
            ? "M20 12H4m7-7-7 7 7 7"
            : direction === "right"
              ? "M4 12h16m-7-7 7 7-7 7"
              : "M5 19 19 5M5 5h14v14"
        }
      />
    </svg>
  );
}
