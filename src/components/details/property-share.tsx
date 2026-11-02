"use client";

import { useRef, useState } from "react";
import styles from "./property-actions.module.css";

export function PropertyShare({
  title,
  address,
  path,
}: {
  title: string;
  address: string;
  path: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [url, setUrl] = useState("");
  const [notice, setNotice] = useState("");
  const [manualCopy, setManualCopy] = useState(false);
  function open() {
    setUrl(new URL(path, window.location.origin).href);
    setNotice("");
    setManualCopy(false);
    dialog.current?.showModal();
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setNotice("Link copied.");
    } catch {
      setManualCopy(true);
      setNotice("Select the link below to copy it manually.");
    }
  }
  return (
    <>
      <button
        type="button"
        className={styles.shareButton}
        onClick={open}
        aria-haspopup="dialog"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 15V3m-4 4 4-4 4 4M5 12v8h14v-8" />
        </svg>
        Share property
      </button>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="share-property-heading"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <button
          type="button"
          className={styles.close}
          aria-label="Close share popup"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        <h2 id="share-property-heading">Share this property</h2>
        <p>
          {title} · {address}
        </p>
        <div className={styles.options}>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className={`${styles.optionIcon} ${styles.whatsapp}`}>
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.4-.2-3 .8.8-2.9-.3-.5A8 8 0 1 1 12 20Zm4.4-5.7c-.2-.1-1.4-.7-1.6-.7-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.3.2-.5.6-1 .1-.2.1-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.6.6-.9 1.3-.9 2.1 0 1.3.9 2.6 1.1 2.8.1.2 1.9 2.9 4.6 4 .6.3 1.1.4 1.5.5.6.2 1.2.2 1.7.1.6-.1 1.4-.6 1.6-1.1.2-.5.2-1 .2-1.1-.1-.2-.2-.2-.4-.3Z" />
              </svg>
            </span>
            WhatsApp
          </a>
          <a
            href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`Take a look at ${title} from XAG Properties:\n\n${url}`)}`}
          >
            <span className={`${styles.optionIcon} ${styles.email}`}>
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 5h18v14H3zM3 6l9 7 9-7" />
              </svg>
            </span>
            Email
          </a>
          <button type="button" onClick={copy}>
            <span className={`${styles.optionIcon} ${styles.copy}`}>
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="m10 13 4-4M8 15l-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0M13 9l1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"
                  transform="translate(1 0)"
                />
              </svg>
            </span>
            Copy Link
          </button>
        </div>
        {manualCopy && (
          <label className={styles.linkLabel}>
            Property link
            <input
              aria-label="Property link"
              value={url}
              readOnly
              onFocus={(event) => event.currentTarget.select()}
            />
          </label>
        )}
        <p role="status" className={styles.notice}>
          {notice}
        </p>
      </dialog>
    </>
  );
}
