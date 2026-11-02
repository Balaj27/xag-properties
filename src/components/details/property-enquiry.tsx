"use client";

import { useId, useState, type FormEvent } from "react";
import { ActionButton } from "@/components/ui/action";
import styles from "./property-actions.module.css";

export function PropertyEnquiry({
  title,
  path,
  recipient,
}: {
  title: string;
  path: string;
  recipient: string;
}) {
  const id = useId();
  const [ready, setReady] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const url = new URL(path, window.location.origin).href;
    const body = `Property: ${title}\n${url}\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone") || "Not provided"}\n\n${data.get("message")}`;
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(`Property enquiry: ${title}`)}&body=${encodeURIComponent(body)}`;
    setReady(true);
  }
  return (
    <form className={styles.form} onSubmit={submit}>
      <label htmlFor={`${id}-name`}>
        Full name <span aria-hidden="true">*</span>
      </label>
      <input
        id={`${id}-name`}
        name="name"
        autoComplete="name"
        required
        maxLength={120}
      />
      <label htmlFor={`${id}-email`}>
        Email address <span aria-hidden="true">*</span>
      </label>
      <input
        id={`${id}-email`}
        name="email"
        type="email"
        autoComplete="email"
        required
        maxLength={254}
      />
      <label htmlFor={`${id}-phone`}>Phone number</label>
      <input
        id={`${id}-phone`}
        name="phone"
        type="tel"
        autoComplete="tel"
        maxLength={40}
      />
      <label htmlFor={`${id}-message`}>
        Message <span aria-hidden="true">*</span>
      </label>
      <textarea
        id={`${id}-message`}
        name="message"
        rows={4}
        required
        maxLength={3000}
        defaultValue={`I’m interested in ${title}. Please send me more information.`}
      />
      <p className={styles.help}>
        Continue to your email app to send your enquiry to the listing broker.
      </p>
      <ActionButton type="submit">Continue to email</ActionButton>
      {ready && (
        <p role="status" className={styles.help}>
          Your enquiry is ready to send in your email app. If it didn’t open,
          email <a href={`mailto:${recipient}`}>{recipient}</a>.
        </p>
      )}
    </form>
  );
}
