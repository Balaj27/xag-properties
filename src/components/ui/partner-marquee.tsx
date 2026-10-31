"use client";

import { useId, useState, type ReactNode } from "react";
import { ActionButton } from "@/components/ui/action";

export function PartnerMarquee({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const trackId = useId();

  return (
    <div className="xag-partner-marquee" data-paused={paused}>
      <div className="xag-partner-controls">
        <ActionButton
          type="button"
          aria-controls={trackId}
          aria-pressed={paused}
          aria-label="Pause automatic partner scrolling"
          onClick={() => setPaused(!paused)}
        >
          {paused ? "Resume" : "Pause"}
        </ActionButton>
      </div>
      <div
        className="xag-partner-viewport"
        tabIndex={0}
        role="region"
        aria-label="Partner logos"
      >
        <div className="xag-partner-track" id={trackId}>
          <div className="xag-partner-group">{children}</div>
          <div className="xag-partner-group" aria-hidden="true">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
