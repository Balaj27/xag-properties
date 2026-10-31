"use client";

import { useState } from "react";
import { ActionButton } from "@/components/ui/action";

export function ArticleShare() {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage("Link copied");
    } catch {
      setMessage("Copy the link from your browser's address bar.");
    }
  }
  return (
    <div>
      <ActionButton onClick={copy}>Copy article link</ActionButton>
      <p role="status" style={{ fontSize: 12, lineHeight: 1.5 }}>
        {message}
      </p>
    </div>
  );
}
