"use client";

// The contact page's form and, beside it, the plan it adds up to. As the owner picks what they need, those parts
// light up round the S and a line of light runs out to each one; the summary under it reads back what they chose.
// It posts to /api/contact; if sending is not set up or fails, it offers the same details as an email instead.
import { useMemo, useRef, useState, type CSSProperties, type FormEvent } from "react";

export type PlanService = { id: string; label: string; icon: string };

const STARTS = ["As soon as possible", "In 1 to 3 months", "Just exploring"];
type Status = "idle" | "sending" | "sent" | "fallback";

export default function ContactPlanner({ services, mark, email }: { services: PlanService[]; mark: string; email: string }) {
  const [needs, setNeeds] = useState<string[]>([]);
  const [start, setStart] = useState("");
  const [business, setBusiness] = useState("");
  const [name, setName] = useState("");
  const [mail, setMail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const toggle = (label: string) => setNeeds((n) => (n.includes(label) ? n.filter((x) => x !== label) : [...n, label]));

  const mailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail);
  const steps = [needs.length > 0, Boolean(business.trim() || start), Boolean(name.trim() && mailOk)];
  const done = steps.filter(Boolean).length;

  const picked = services.filter((s) => needs.includes(s.label));
  const summary = useMemo(() => {
    const what = picked.length ? picked.map((s) => s.label).join(" + ") : "Pick what you need";
    const forWho = business.trim() ? `for ${business.trim()}` : "for your business";
    return { what, forWho, when: start || "Start date open" };
  }, [picked, business, start]);

  const mailto = () => {
    const body = [
      `Name: ${name}`,
      `Email: ${mail}`,
      `Phone or WhatsApp: ${phone || "Not given"}`,
      `Business: ${business || "Not given"}`,
      `Needs: ${needs.join(", ") || "Not given"}`,
      `When: ${start || "Not given"}`,
      "",
      message,
    ].join("\n");
    return `mailto:${email}?subject=${encodeURIComponent(`New project: ${name || "website enquiry"}`)}&body=${encodeURIComponent(body)}`;
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Please add your name.";
    if (!mailOk) errs.email = "Please add an email address we can reply to.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      formRef.current?.querySelector<HTMLElement>(errs.name ? "#cp-name" : "#cp-email")?.focus();
      return;
    }
    setStatus("sending");
    const hp = (formRef.current?.elements.namedItem("company_site") as HTMLInputElement | null)?.value ?? "";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email: mail, phone, business, needs, start, message, company_site: hp }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) setStatus("sent");
      else if (res.status === 422 && data.errors) {
        setErrors(data.errors);
        setStatus("idle");
      } else setStatus("fallback");
    } catch {
      setStatus("fallback");
    }
  };

  return (
    <div className={`cp${status === "sent" ? " is-sent" : ""}`}>
      <div className="cp-form-wrap">
        {status === "sent" ? (
          <div className="cp-done" role="status">
            <span className="cp-done-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            </span>
            <h2>Thank you, {name.split(" ")[0]}.</h2>
            <p>
              We have your details and will reply to <b>{mail}</b>. Next, we plan it with you on a short call, then send a written plan with the price
              and timeline.
            </p>
            <a className="button secondary" href="/services">
              Look at our samples meanwhile
            </a>
          </div>
        ) : (
          <form ref={formRef} className="cp-form" noValidate onSubmit={submit} aria-describedby="cp-progress-text">
            <div className="cp-progress" aria-hidden="true">
              <i style={{ "--p": done / 3 } as CSSProperties} />
            </div>
            <p id="cp-progress-text" className="sr-only">
              {done} of 3 parts filled in.
            </p>

            <fieldset className={`cp-step${steps[0] ? " is-done" : ""}`}>
              <legend>
                <span className="cp-num">1</span>
                What do you need?
              </legend>
              <p className="cp-hint">Pick one or more. Not sure? Pick that and we will help you choose.</p>
              <div className="cp-needs">
                {[...services.map((s) => ({ label: s.label, icon: s.icon })), { label: "Not sure yet", icon: "" }].map((s) => {
                  const on = needs.includes(s.label);
                  return (
                    <label key={s.label} className={`cp-need${on ? " is-on" : ""}`}>
                      <input type="checkbox" name="need" value={s.label} checked={on} onChange={() => toggle(s.label)} />
                      <span className="cp-need-ic" aria-hidden="true" dangerouslySetInnerHTML={{ __html: s.icon || "<b>?</b>" }} />
                      <span>{s.label}</span>
                      <span className="cp-check" aria-hidden="true">
                        <svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m3.5 8.5 3 3 6-7" />
                        </svg>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className={`cp-step${steps[1] ? " is-done" : ""}`}>
              <legend>
                <span className="cp-num">2</span>
                About the business
              </legend>
              <div className="cp-field">
                <label htmlFor="cp-business">Business name and what it does</label>
                <input id="cp-business" type="text" autoComplete="organization" placeholder="For example: Rahim Motors, scooter dealer" value={business} onChange={(e) => setBusiness(e.target.value)} />
              </div>
              <div className="cp-field">
                <span className="cp-label" id="cp-start-label">
                  When do you want to start?
                </span>
                <div className="cp-starts" role="radiogroup" aria-labelledby="cp-start-label">
                  {STARTS.map((s) => (
                    <label key={s} className={`cp-start${start === s ? " is-on" : ""}`}>
                      <input type="radio" name="start" value={s} checked={start === s} onChange={() => setStart(s)} />
                      <span>{s}</span>
                    </label>
                  ))}
                </div>
              </div>
            </fieldset>

            <fieldset className={`cp-step${steps[2] ? " is-done" : ""}`}>
              <legend>
                <span className="cp-num">3</span>
                How do we reach you?
              </legend>
              <div className="cp-two">
                <div className={`cp-field${errors.name ? " has-error" : ""}`}>
                  <label htmlFor="cp-name">Your name</label>
                  <input id="cp-name" type="text" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "cp-name-err" : undefined} />
                  {errors.name && (
                    <small className="cp-err" id="cp-name-err">
                      {errors.name}
                    </small>
                  )}
                </div>
                <div className={`cp-field${errors.email ? " has-error" : ""}`}>
                  <label htmlFor="cp-email">Email</label>
                  <input id="cp-email" type="email" inputMode="email" autoComplete="email" required value={mail} onChange={(e) => setMail(e.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "cp-email-err" : undefined} />
                  {errors.email && (
                    <small className="cp-err" id="cp-email-err">
                      {errors.email}
                    </small>
                  )}
                </div>
              </div>
              <div className="cp-field">
                <label htmlFor="cp-phone">
                  Phone or WhatsApp <span className="cp-opt">(optional)</span>
                </label>
                <input id="cp-phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>
              <div className="cp-field">
                <label htmlFor="cp-msg">
                  Anything else we should know? <span className="cp-opt">(optional)</span>
                </label>
                <textarea id="cp-msg" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
              </div>
              {/* people never see this field; bots fill it in */}
              <div className="cp-hp" aria-hidden="true">
                <label htmlFor="cp-site">Leave this empty</label>
                <input id="cp-site" name="company_site" type="text" tabIndex={-1} autoComplete="off" />
              </div>
            </fieldset>

            <div className="cp-end">
              <button type="submit" className="button primary cp-send" disabled={status === "sending"}>
                {status === "sending" ? "Sending" : "Send project details"}
              </button>
              <p className="cp-status" role="status">
                {status === "fallback" && (
                  <>
                    We could not send it from here just now. <a href={mailto()}>Send the same details by email</a> instead.
                  </>
                )}
              </p>
            </div>
          </form>
        )}
      </div>

      {/* the plan, as it is being chosen */}
      <aside className="cp-plan" aria-label="Your plan so far">
        <div className="cp-hub" aria-hidden="true">
          {services.map((s, i) => {
            const on = needs.includes(s.label) || status === "sent";
            return (
              <span key={s.id} className={`cp-spoke${on ? " is-on" : ""}`} style={{ "--a": `${-90 + i * (360 / services.length)}deg`, "--k": i } as CSSProperties}>
                <i />
              </span>
            );
          })}
          <span className="cp-core" dangerouslySetInnerHTML={{ __html: mark }} />
          {services.map((s, i) => {
            const on = needs.includes(s.label) || status === "sent";
            return (
              <span key={s.id} className={`cp-node${on ? " is-on" : ""}`} style={{ "--a": `${-90 + i * (360 / services.length)}deg` } as CSSProperties}>
                <span className="cp-node-in">
                  <span dangerouslySetInnerHTML={{ __html: s.icon }} />
                  <small>{s.label}</small>
                </span>
              </span>
            );
          })}
        </div>
        <div className="cp-summary" aria-live="polite">
          <span className="cp-label">Your plan so far</span>
          <b key={summary.what} className="cp-what">
            {summary.what}
          </b>
          <span>
            {summary.forWho}, {summary.when.toLowerCase()}.
          </span>
        </div>
        <ol className="cp-next">
          <li>
            <b>We read it and reply by email</b>
          </li>
          <li>
            <b>A short call to plan it with you</b>
          </li>
          <li>
            <b>A written plan with the price and timeline</b>
          </li>
        </ol>
        <a className="cp-direct" href={`mailto:${email}`}>
          Rather write to us? <b>{email}</b>
        </a>
      </aside>
    </div>
  );
}
