"use client";

import { useState, type FormEvent } from "react";

const NEEDS = ["Website", "CRM system", "Company app", "AI chat bot", "Social marketing", "Not sure yet"];

// Not wired to anything yet: data-endpoint stays empty until we pick where enquiries go (email, CRM, or the admin panel).
export default function StartForm() {
  const [state, setState] = useState<"idle" | "unsent">("idle");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      (form.querySelector(":invalid") as HTMLElement | null)?.focus();
      return;
    }
    setState("unsent");
  };

  return (
    <form className="start-form" data-endpoint="" noValidate onSubmit={submit}>
      <div className="field">
        <label htmlFor="f-name">Your name</label>
        <input id="f-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="f-email">Email</label>
        <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required />
      </div>
      <fieldset className="field">
        <legend>What do you need?</legend>
        <div className="needs">
          {NEEDS.map((n) => (
            <label key={n} className="need">
              <input type="checkbox" name="need" value={n} />
              <span>{n}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="field">
        <label htmlFor="f-msg">Tell us about the business</label>
        <textarea id="f-msg" name="message" rows={4} />
      </div>
      <div className="form-end">
        <button type="submit" className="button primary">
          Send project details
        </button>
        <p className="form-status" role="status">
          {state === "unsent" &&
            "This form is not connected yet, so nothing was sent. Please use the email address beside it for now."}
        </p>
      </div>
    </form>
  );
}
