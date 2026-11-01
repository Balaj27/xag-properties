"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { brand } from "@/lib/brand";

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
      "Your message has not been sent. Please use the email or phone links below to reach our team.",
    );
  }
  return (
    <form className={className} onSubmit={submit}>
      {children}
      <p className="form-notice">
        Online enquiries are not connected yet. Please email{" "}
        <a href={`mailto:${brand.email}`}>{brand.email}</a> or call{" "}
        <a href={brand.phoneHref}>{brand.phone}</a>.
      </p>
      {message && (
        <p role="status" className="form-notice">
          {message}
        </p>
      )}
    </form>
  );
}
