"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT, copy, type Lang } from "./content";

// Requests are delivered by FormSubmit (formsubmit.co) to CONTACT.email.
// The very first submission sends a one-time activation link to that inbox.
const ENDPOINT = `https://formsubmit.co/ajax/${CONTACT.email}`;

type Status = "idle" | "sending" | "done" | "error";

export default function ContactForm({ lang }: { lang: Lang }) {
  const t = copy[lang].form;
  const steps = t.steps;
  const total = steps.length;
  const [step, setStep] = useState(0); // 0..total-1 = questions, total = review
  const [values, setValues] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [honey, setHoney] = useState("");
  const inputRef = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const touched = useRef(false);

  useEffect(() => {
    // focus the new field when moving between steps (not on first page load)
    if (touched.current) inputRef.current?.focus({ preventScroll: true });
  }, [step]);

  const current = steps[step];
  const value = current ? values[current.key] ?? "" : "";

  function validate(): boolean {
    if (!current) return true;
    const v = value.trim();
    if (!current.optional && !v) {
      setError(t.required);
      return false;
    }
    if (current.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      setError(t.invalidEmail);
      return false;
    }
    return true;
  }

  function next() {
    touched.current = true;
    if (!validate()) return;
    setError("");
    setStep((s) => Math.min(total, s + 1));
  }

  function back() {
    touched.current = true;
    setError("");
    setStep((s) => Math.max(0, s - 1));
  }

  async function submit() {
    if (honey) {
      setStatus("done"); // bots fill the hidden field
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `${t.subject}: ${values.name ?? ""}`,
          _template: "table",
          _captcha: "false",
          _replyto: values.email,
          Email: values.email ?? "",
          Name: values.name ?? "",
          Phone: values.phone || "-",
          "Current website": values.website || "-",
          "About the business": values.business ?? "",
          Language: lang === "es" ? "Español" : "English",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false || data.success === "false") throw new Error(data.message || "failed");
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="stepper stepper-done" role="status">
        <span className="done-check" aria-hidden="true">✓</span>
        <p>{t.success}</p>
      </div>
    );
  }

  return (
    <form
      className="stepper"
      onSubmit={(e) => {
        e.preventDefault();
        if (step < total) next();
        else submit();
      }}
      noValidate
    >
      <h3 className="stepper-title">{t.title}</h3>
      <div className="stepper-progress" aria-hidden="true">
        {steps.map((s, i) => (
          <span key={s.key} className={i < step ? "done" : i === step ? "now" : ""} />
        ))}
      </div>

      {/* hidden field that only bots fill in */}
      <input className="hp" tabIndex={-1} autoComplete="off" name="_honey" value={honey} onChange={(e) => setHoney(e.target.value)} aria-hidden="true" />

      {current ? (
        <div className="stepper-step" key={current.key}>
          <label htmlFor={`f-${current.key}`}>
            <span className="step-count">{t.stepOf(step + 1, total)}</span>
            {current.label}
          </label>
          <div className="stepper-row">
            {current.type === "textarea" ? (
              <textarea
                id={`f-${current.key}`}
                ref={inputRef}
                rows={3}
                value={value}
                placeholder={current.placeholder}
                onChange={(e) => setValues((v) => ({ ...v, [current.key]: e.target.value }))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                    e.preventDefault();
                    next();
                  }
                }}
              />
            ) : (
              <input
                id={`f-${current.key}`}
                ref={inputRef}
                type={current.type}
                inputMode={current.type === "url" ? "url" : undefined}
                autoComplete={current.key === "email" ? "email" : current.key === "name" ? "name" : current.key === "phone" ? "tel" : "url"}
                value={value}
                placeholder={current.placeholder}
                onChange={(e) => setValues((v) => ({ ...v, [current.key]: e.target.value }))}
              />
            )}
            <button className="arrow-btn" type="submit" aria-label={t.next}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
          <p className="stepper-error" role="alert">
            {error}
          </p>
        </div>
      ) : (
        <div className="stepper-step stepper-review" key="review">
          <p className="stepper-ready">{t.ready}</p>
          <dl>
            {steps.map((s) =>
              values[s.key] ? (
                <div key={s.key}>
                  <dt>{s.label}</dt>
                  <dd>{values[s.key]}</dd>
                </div>
              ) : null,
            )}
          </dl>
          <button className="button button-neon submit-btn" type="submit" disabled={status === "sending"}>
            {status === "sending" ? t.sending : t.submit}
          </button>
          {status === "error" && (
            <p className="stepper-error" role="alert">
              {t.error} <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </p>
          )}
        </div>
      )}

      <div className="stepper-foot">
        {step > 0 ? (
          <button type="button" className="back-btn" onClick={back}>
            ← {t.back}
          </button>
        ) : (
          <span />
        )}
        <p>{t.idle}</p>
      </div>
    </form>
  );
}
