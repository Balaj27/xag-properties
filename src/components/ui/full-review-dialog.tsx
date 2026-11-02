"use client";

import { useId, useRef, type ReactNode } from "react";
import { ArrowIcon } from "./arrow-icon";
import styles from "@/components/pages/home/testimonials.module.css";

export function FullReviewDialog({
  name,
  text,
  sourceUrl,
  children,
}: {
  name: string;
  text: string;
  sourceUrl: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const previousOverflow = useRef<string | null>(null);
  const id = useId();
  function open() {
    previousOverflow.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
  }
  function restoreScrolling() {
    if (previousOverflow.current !== null) {
      document.body.style.overflow = previousOverflow.current;
      previousOverflow.current = null;
    }
  }
  return (
    <>
      <button
        type="button"
        className={styles.readMore}
        onClick={open}
        aria-haspopup="dialog"
      >
        Read full review
      </button>
      <dialog
        ref={dialog}
        data-review-dialog
        className={styles.reviewDialog}
        aria-labelledby={id}
        onClose={restoreScrolling}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className={styles.dialogTop}>
          <h2 id={id}>Review by {name}</h2>
          <button
            type="button"
            className={styles.dialogClose}
            aria-label="Close full review"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </div>
        <div className={styles.dialogContent}>
          {children}
          <p className={styles.fullReviewText}>{text}</p>
        </div>
        <div className={styles.dialogFooter}>
          <a
            className={styles.source}
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read on Google <ArrowIcon />
          </a>
        </div>
      </dialog>
    </>
  );
}
