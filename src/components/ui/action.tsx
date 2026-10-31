import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";

type ActionStyle = { onDark?: boolean; className?: string };
function actionClass({ onDark, className = "" }: ActionStyle) {
  return `xag-action ${onDark ? "xag-action--inverse" : ""} ${className}`;
}

export function ActionLink({
  children,
  onDark,
  className,
  ...props
}: ComponentProps<typeof Link> & ActionStyle) {
  return (
    <Link {...props} className={actionClass({ onDark, className })}>
      <span className="xag-action-label">{children}</span>
    </Link>
  );
}

export function ActionButton({
  children,
  onDark,
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & ActionStyle) {
  return (
    <button
      {...props}
      type={type}
      className={actionClass({ onDark, className })}
    >
      <span className="xag-action-label">{children}</span>
    </button>
  );
}

/** Visual CTA inside a card whose separate overlay link owns interaction. */
export function ActionVisual({ children }: { children: ReactNode }) {
  return (
    <span className="xag-action xag-action--visual" aria-hidden="true">
      <span className="xag-action-label">{children}</span>
    </span>
  );
}
