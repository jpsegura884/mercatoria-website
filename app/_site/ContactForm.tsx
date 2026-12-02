"use client";

import { useState } from "react";
import { CONTACT, copy, type Lang } from "./content";

export default function ContactForm({ lang }: { lang: Lang }) {
  const t = copy[lang].form;
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const business = get("business");
    const body = [
      `${t.body.name}: ${get("name")}`,
      `${t.body.business}: ${business}`,
      `${t.body.website}: ${get("website") || t.body.none}`,
      `${t.body.phone}: ${get("phone") || "-"}`,
      "",
      get("message"),
    ].join("\n");
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(t.subject(business))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <form className="preview-form" onSubmit={onSubmit}>
      <div className="row2">
        <label>
          {t.name}
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          {t.business}
          <input name="business" autoComplete="organization" required />
        </label>
      </div>
      <div className="row2">
        <label>
          <span>
            {t.website} <em>{t.websiteHint}</em>
          </span>
          <input name="website" inputMode="url" placeholder="yourbusiness.com" />
        </label>
        <label>
          <span>
            {t.phone} <em>{t.phoneHint}</em>
          </span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
      </div>
      <label>
        {t.message}
        <textarea name="message" rows={3} placeholder={t.messagePlaceholder} />
      </label>
      <button className="button button-chili" type="submit">
        {t.submit}
      </button>
      <p className="form-status" role="status" aria-live="polite">
        {sent ? (
          <>
            {t.sent}{" "}
            <button type="button" className="copy-email" onClick={copyEmail}>
              {copied ? t.copied : CONTACT.email}
            </button>
          </>
        ) : (
          t.idle
        )}
      </p>
    </form>
  );
}
