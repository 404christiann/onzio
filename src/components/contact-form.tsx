"use client";

import { useState, type FormEvent } from "react";
import { contactInterests, type ContactInterest } from "@/lib/contact";
import type { Dictionary, Locale } from "@/i18n";
import { leadProps } from "@/lib/tracking/audience";
import { currentPageContext, getPostHogDistinctId, getStoredAttribution, track } from "@/lib/tracking/browser";
import { createEventId } from "@/lib/tracking/event-id";
import { shouldFireBrowserLead } from "@/lib/tracking/plan";

type FormStatus = "idle" | "sending" | "success" | "error";
export function ContactForm({ dict, lang, defaultInterest }: {
  dict: Dictionary["contact"]["form"];
  lang: Locale;
  /** The interest that starts checked. None is checked when it is left out. */
  defaultInterest?: ContactInterest;
}) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus("sending");
    setErrorMessage("");

    const eventId = createEventId();
    const posthogId = getPostHogDistinctId();
    // The page the form is on, as the server rendered it. The server re-checks it and works out the audience itself.
    const pageType = currentPageContext().page_type;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          interest: formData.get("interest"),
          companyWebsite: formData.get("companyWebsite"),
          eventId,
          attribution: getStoredAttribution(),
          lang,
          ...(pageType === undefined ? {} : { pageType }),
          ...(posthogId === undefined ? {} : { posthogId }),
        }),
      });

      const result = await response.json() as { ok?: boolean; sent?: boolean; message?: string };
      if (!response.ok || !result.ok) {
        // The server's messages are English; other locales show their own.
        if (lang !== "en") {
          setStatus("error");
          setErrorMessage(response.status === 400 ? dict.errorValidation : dict.errorGeneric);
          return;
        }
        throw new Error(result.message ?? "Your inquiry could not be sent. Please try again.");
      }

      if (shouldFireBrowserLead(result)) {
        // Same builder as the server's CAPI event, so the two copies Meta dedupes by event_id agree.
        track("Lead", { ...leadProps({ interest: formData.get("interest"), pageType, lang }) }, { eventId });
      }
      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus("error");
      if (lang !== "en") setErrorMessage(dict.errorGeneric);
      else setErrorMessage(error instanceof Error ? error.message : "Your inquiry could not be sent. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="contact-form contact-success" role="status" aria-live="polite">
        <h3 className="section-title">{dict.successTitle}</h3>
        <p>{dict.successText}</p>
      </div>
    );
  }

  return (
    <form className="contact-form" aria-label={dict.ariaLabel} aria-busy={status === "sending"} onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          <span>{dict.nameLabel}</span>
          <span className="form-control">
            <input type="text" name="name" autoComplete="name" minLength={2} maxLength={80} placeholder={dict.namePlaceholder} required />
          </span>
        </label>
        <label>
          <span>{dict.emailLabel}</span>
          <span className="form-control">
            <input type="email" name="email" autoComplete="email" maxLength={254} placeholder={dict.emailPlaceholder} required />
          </span>
        </label>
        <label>
          <span>{dict.phoneLabel}</span>
          <span className="form-control">
            <input type="tel" name="phone" autoComplete="tel" inputMode="tel" minLength={7} maxLength={30} placeholder={dict.phonePlaceholder} required />
          </span>
        </label>
      </div>

      <fieldset className="form-topics">
        <legend>{dict.interestLegend}</legend>
        <div className="form-topic-grid">
          {contactInterests.map((interest) => (
            <label className="form-topic" key={interest.value}>
              <input type="radio" name="interest" value={interest.value} defaultChecked={interest.value === defaultInterest} required />
              <span className="form-topic-content">
                <span>{dict.interests[interest.value]}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="form-honeypot" aria-hidden="true">
        Company website
        <input type="text" name="companyWebsite" tabIndex={-1} autoComplete="off" />
      </label>

      {/* Both labels share one cell, so the button never changes width; they cross-fade. */}
      <button className="button button-primary form-submit" type="submit" disabled={status === "sending"} data-state={status === "sending" ? "sending" : "idle"}>
        <span className="form-submit-label" aria-hidden={status === "sending"}>{dict.submit}</span>
        <span className="form-submit-label" aria-hidden={status !== "sending"}><span className="form-submit-ring" />{dict.sending}</span>
      </button>
      {status === "error" && <p className="form-error" role="alert">{errorMessage}</p>}
      <p className="form-consent">{dict.consent}</p>
    </form>
  );
}
