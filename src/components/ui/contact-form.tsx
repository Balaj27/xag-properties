"use client";

import { useState, type FormEvent, type ReactNode } from "react";

export function ContactForm({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const [message, setMessage] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "This template form is ready for integration. Messages are not sent yet; contact details will be added with the final website copy.",
    );
  }
  return (
    <form className={className} onSubmit={submit}>
      {children}
      <p className="form-notice">
        Demo form — online enquiries are not connected yet.
      </p>
      {message && (
        <p role="status" className="form-notice">
          {message}
        </p>
      )}
    </form>
  );
}
