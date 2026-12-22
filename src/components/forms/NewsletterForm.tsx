"use client";

import { useState, useId } from "react";
import styles from "./NewsletterForm.module.css";

export function NewsletterForm() {
  const emailId = useId();
  const consentId = useId();
  const feedbackId = useId();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setMessage("Enter a valid email address.");
      return;
    }
    if (!consent) {
      setStatus("error");
      setMessage("Confirm consent to subscribe.");
      return;
    }

    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, consent, website }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setStatus("error");
        setMessage(data.error || "Unable to subscribe. Please retry.");
        return;
      }
      setStatus("success");
      setMessage(data.message);
      if (!data.duplicate) {
        setEmail("");
        setConsent(false);
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Your address was not sent.");
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <label htmlFor={emailId} className={styles.label}>
        Journal Dispatch
      </label>
      <div className={styles.row}>
        <input
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@domain.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={styles.input}
          aria-invalid={status === "error"}
          aria-describedby={message ? feedbackId : undefined}
          required
        />
        <button type="submit" className="btn btn-primary" disabled={status === "loading"}>
          {status === "loading" ? "Sending..." : "Subscribe"}
        </button>
      </div>

      <label htmlFor={consentId} className={styles.consent}>
        <input
          id={consentId}
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
        />
        <span>Agree to occasional studio essays (local dev adapter active, no live mail sent).</span>
      </label>

      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor={`${emailId}-web`}>Leave empty</label>
        <input
          id={`${emailId}-web`}
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {message && (
        <p
          id={feedbackId}
          role={status === "error" ? "alert" : "status"}
          className={`${styles.feedback} ${
            status === "error" ? styles.feedbackError : styles.feedbackSuccess
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
