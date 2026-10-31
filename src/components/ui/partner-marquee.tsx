import type { ReactNode } from "react";

export function PartnerMarquee({ children }: { children: ReactNode }) {
  return (
    <div className="xag-partner-marquee">
      <div
        className="xag-partner-viewport"
        tabIndex={0}
        role="region"
        aria-label="Partner logos"
      >
        <div className="xag-partner-track">
          <div className="xag-partner-group">{children}</div>
          <div className="xag-partner-group" aria-hidden="true">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
