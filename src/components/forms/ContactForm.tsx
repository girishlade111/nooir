"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./ContactForm.module.css";

interface ServiceOption {
  value: string;
  label: string;
}

interface ContactFormProps {
  serviceOptions: ServiceOption[];
  initialService: string;
}

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  organization: string;
  projectSummary: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  consent: boolean;
  website: string;
}

export function ContactForm({ serviceOptions, initialService }: ContactFormProps) {
  const formId = useId();
  const [form, setForm] = useState<FormState>({
    firstName: "",
    lastName: "",
    email: "",
    organization: "",
    projectSummary: "",
    service: initialService,
    budget: "",
    timeline: "",
    message: "",
    consent: false,
    website: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [successDetail, setSuccessDetail] = useState<{ id: string; message: string; delivered: boolean } | null>(null);

  // Custom accessible ARIA listbox state
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeOptionIdx, setActiveOptionIdx] = useState(
    Math.max(
      0,
      serviceOptions.findIndex((opt) => opt.value === initialService)
    )
  );
  const listboxContainerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const typeaheadRef = useRef("");
  const typeaheadTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (!listboxContainerRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [menuOpen]);

  const selectedLabel =
    serviceOptions.find((opt) => opt.value === form.service)?.label ??
    serviceOptions[0]?.label ??
    "Select a service";

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  function handleListboxKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (!menuOpen) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setMenuOpen(true);
      }
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      setMenuOpen(false);
      triggerRef.current?.focus();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveOptionIdx((prev) => (prev + 1) % serviceOptions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveOptionIdx((prev) => (prev - 1 + serviceOptions.length) % serviceOptions.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveOptionIdx(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveOptionIdx(serviceOptions.length - 1);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const chosen = serviceOptions[activeOptionIdx];
      if (chosen) updateField("service", chosen.value);
      setMenuOpen(false);
      triggerRef.current?.focus();
    } else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey) {
      typeaheadRef.current += event.key.toLowerCase();
      if (typeaheadTimerRef.current) window.clearTimeout(typeaheadTimerRef.current);
      typeaheadTimerRef.current = window.setTimeout(() => {
        typeaheadRef.current = "";
      }, 600);
      const match = serviceOptions.findIndex((o) =>
        o.label.toLowerCase().startsWith(typeaheadRef.current)
      );
      if (match >= 0) setActiveOptionIdx(match);
    }
  }

  function validateClient(): Record<string, string> {
    const next: Record<string, string> = {};
    if (!form.firstName.trim()) next.firstName = "Enter your first name.";
    if (!form.lastName.trim()) next.lastName = "Enter your last name.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (form.projectSummary.trim().length < 4) {
      next.projectSummary = "Provide a brief project summary (at least 4 characters).";
    }
    if (form.message.trim().length < 20) {
      next.message = "Share at least 20 characters about your project scope.";
    }
    if (!form.consent) {
      next.consent = "Confirm consent so we can process this inquiry.";
    }
    return next;
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (status === "loading") return;

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setServerError("");
      setStatus("error");
      window.setTimeout(() => errorSummaryRef.current?.focus(), 0);
      return;
    }

    setStatus("loading");
    setServerError("");
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(data.error || "Unable to submit inquiry. Your entries are preserved.");
        setStatus("error");
        window.setTimeout(() => errorSummaryRef.current?.focus(), 0);
        return;
      }

      setSuccessDetail({ id: data.id, message: data.message, delivered: Boolean(data.delivered) });
      setStatus("success");
    } catch {
      setServerError("Network error while sending inquiry. Your entries are preserved so you can retry.");
      setStatus("error");
      window.setTimeout(() => errorSummaryRef.current?.focus(), 0);
    }
  }

  if (status === "success" && successDetail) {
    return (
      <div className={styles.successBox} role="status">
        <span className="eyebrow">
          Reference {successDetail.id}
        </span>
        <h2 className="heading-md">Inquiry Received</h2>
        <p>{successDetail.message}</p>
        {!successDetail.delivered && (
          <p className={styles.adapterNote}>
            Adapter mode: local development. Configure CONTACT_WEBHOOK_URL in deployment settings to route live inquiries.
          </p>
        )}
        <div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setStatus("idle");
              setSuccessDetail(null);
              setForm({
                firstName: "",
                lastName: "",
                email: "",
                organization: "",
                projectSummary: "",
                service: initialService,
                budget: "",
                timeline: "",
                message: "",
                consent: false,
                website: "",
              });
            }}
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  const errorKeys = Object.keys(errors);

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {(serverError || errorKeys.length > 0) && (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          className={styles.errorSummary}
        >
          <strong>
            {serverError || "Please review the highlighted fields below:"}
          </strong>
          {errorKeys.length > 0 && (
            <ul>
              {errorKeys.map((key) => (
                <li key={key}>{errors[key]}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className={styles.rowTwo}>
        <div className={styles.field}>
          <label htmlFor={`${formId}-first`} className={styles.label}>
            First Name *
          </label>
          <input
            id={`${formId}-first`}
            name="firstName"
            type="text"
            autoComplete="given-name"
            required
            value={form.firstName}
            onChange={(e) => updateField("firstName", e.target.value)}
            className={`${styles.input} ${errors.firstName ? styles.invalid : ""}`}
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={errors.firstName ? `${formId}-first-err` : undefined}
          />
          {errors.firstName && (
            <span id={`${formId}-first-err`} className={styles.fieldError}>
              {errors.firstName}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor={`${formId}-last`} className={styles.label}>
            Last Name *
          </label>
          <input
            id={`${formId}-last`}
            name="lastName"
            type="text"
            autoComplete="family-name"
            required
            value={form.lastName}
            onChange={(e) => updateField("lastName", e.target.value)}
            className={`${styles.input} ${errors.lastName ? styles.invalid : ""}`}
            aria-invalid={Boolean(errors.lastName)}
            aria-describedby={errors.lastName ? `${formId}-last-err` : undefined}
          />
          {errors.lastName && (
            <span id={`${formId}-last-err`} className={styles.fieldError}>
              {errors.lastName}
            </span>
          )}
        </div>
      </div>

      <div className={styles.rowTwo}>
        <div className={styles.field}>
          <label htmlFor={`${formId}-email`} className={styles.label}>
            Email Address *
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            className={`${styles.input} ${errors.email ? styles.invalid : ""}`}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${formId}-email-err` : undefined}
          />
          {errors.email && (
            <span id={`${formId}-email-err`} className={styles.fieldError}>
              {errors.email}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor={`${formId}-org`} className={styles.label}>
            Organization <span className={styles.optional}>(Optional)</span>
          </label>
          <input
            id={`${formId}-org`}
            name="organization"
            type="text"
            autoComplete="organization"
            value={form.organization}
            onChange={(e) => updateField("organization", e.target.value)}
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor={`${formId}-summary`} className={styles.label}>
          Project Summary *
        </label>
        <input
          id={`${formId}-summary`}
          name="projectSummary"
          type="text"
          required
          value={form.projectSummary}
          onChange={(e) => updateField("projectSummary", e.target.value)}
          placeholder="Example: Rebrand and archive site launch"
          className={`${styles.input} ${errors.projectSummary ? styles.invalid : ""}`}
          aria-invalid={Boolean(errors.projectSummary)}
          aria-describedby={errors.projectSummary ? `${formId}-summary-err` : undefined}
        />
        {errors.projectSummary && (
          <span id={`${formId}-summary-err`} className={styles.fieldError}>
            {errors.projectSummary}
          </span>
        )}
      </div>

      <div className={styles.field} ref={listboxContainerRef}>
        <span id={`${formId}-service-label`} className={styles.label}>
          Service Focus *
        </span>
        <button
          ref={triggerRef}
          id={`${formId}-service-btn`}
          type="button"
          className={`${styles.listboxTrigger} ${errors.service ? styles.invalid : ""}`}
          aria-haspopup="listbox"
          aria-expanded={menuOpen}
          aria-labelledby={`${formId}-service-label ${formId}-service-btn`}
          aria-controls={`${formId}-service-list`}
          onClick={() => setMenuOpen((prev) => !prev)}
          onKeyDown={handleListboxKeyDown}
        >
          <span>{selectedLabel}</span>
          <ChevronDown size={18} className={styles.listboxChevron} aria-hidden="true" />
        </button>

        {menuOpen && (
          <ul
            id={`${formId}-service-list`}
            role="listbox"
            aria-labelledby={`${formId}-service-label`}
            className={styles.listboxMenu}
          >
            {serviceOptions.map((option, idx) => {
              const isSelected = option.value === form.service;
              const isActive = idx === activeOptionIdx;
              return (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                  className={`${styles.listboxOption} ${isActive ? styles.listboxOptionActive : ""} ${isSelected ? styles.listboxOptionSelected : ""}`}
                  onMouseEnter={() => setActiveOptionIdx(idx)}
                  onClick={() => {
                    updateField("service", option.value);
                    setMenuOpen(false);
                    triggerRef.current?.focus();
                  }}
                >
                  <span>{option.label}</span>
                  {isSelected && <Check size={16} aria-hidden="true" />}
                </li>
              );
            })}
          </ul>
        )}
        {errors.service && <span className={styles.fieldError}>{errors.service}</span>}
      </div>

      <div className={styles.rowTwo}>
        <div className={styles.field}>
          <label htmlFor={`${formId}-budget`} className={styles.label}>
            Estimated Budget <span className={styles.optional}>(Optional)</span>
          </label>
          <input
            id={`${formId}-budget`}
            name="budget"
            type="text"
            value={form.budget}
            onChange={(e) => updateField("budget", e.target.value)}
            placeholder="Example: $12,000 - $30,000"
            className={styles.input}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor={`${formId}-timeline`} className={styles.label}>
            Desired Timeline <span className={styles.optional}>(Optional)</span>
          </label>
          <input
            id={`${formId}-timeline`}
            name="timeline"
            type="text"
            value={form.timeline}
            onChange={(e) => updateField("timeline", e.target.value)}
            placeholder="Example: Q2 2027"
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor={`${formId}-message`} className={styles.label}>
          Project Details *
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          required
          value={form.message}
          onChange={(e) => updateField("message", e.target.value)}
          className={`${styles.textarea} ${errors.message ? styles.invalid : ""}`}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${formId}-message-err` : undefined}
        />
        {errors.message && (
          <span id={`${formId}-message-err`} className={styles.fieldError}>
            {errors.message}
          </span>
        )}
      </div>

      <label htmlFor={`${formId}-consent`} className={styles.consentRow}>
        <input
          id={`${formId}-consent`}
          type="checkbox"
          checked={form.consent}
          onChange={(e) => updateField("consent", e.target.checked)}
          aria-invalid={Boolean(errors.consent)}
        />
        <span>
          I agree to share this inquiry with the studio for review. No external email is sent in local development mode.
        </span>
      </label>
      {errors.consent && <span className={styles.fieldError}>{errors.consent}</span>}

      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Leave empty</label>
        <input
          id={`${formId}-website`}
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      <div className={styles.submitRow}>
        <button type="submit" className="btn btn-primary" disabled={status === "loading"}>
          {status === "loading" ? "Submitting..." : "Send Message"}
        </button>
        <span className={styles.adapterNote}>
          Validated with Zod on client and server.
        </span>
      </div>
    </form>
  );
}
