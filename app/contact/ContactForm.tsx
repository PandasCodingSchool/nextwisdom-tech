"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { company, projectNeeds } from "../lib/site-data";

type Values = { name: string; email: string; company: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;
type Status = "idle" | "invalid" | "sending" | "success" | "error";

const empty: Values = { name: "", email: "", company: "", message: "" };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "That email address doesn't look right. Check for typos.";
  const m = v.message.trim();
  if (!m) e.message = "Please tell us a little about your project.";
  else if (m.length < 20) e.message = "Please add a bit more detail (at least 20 characters).";
  return e;
}

/** Delivers the enquiry to /api/contact, which appends it to the Google Sheet. Throws on failure. */
async function sendMessage(payload: Values & { needs: string[]; website: string }): Promise<void> {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
  if (!res.ok || !data?.ok) throw new Error("Message not sent");
}

export default function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [needs, setNeeds] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [honeypot, setHoneypot] = useState("");

  const busy = status === "sending";
  const errCount = Object.values(errors).filter(Boolean).length;

  const set = (id: keyof Values) => (e: { target: { value: string } }) => {
    const val = e.target.value;
    setValues((v) => ({ ...v, [id]: val }));
    setErrors((er) => ({ ...er, [id]: undefined }));
  };

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (busy) return;
    const e = validate(values);
    const keys = Object.keys(e);
    if (keys.length) {
      setErrors(e);
      setStatus("invalid");
      setTimeout(() => document.getElementById(`f-${keys[0]}`)?.focus(), 0);
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      await sendMessage({ ...values, needs, website: honeypot });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setValues(empty);
    setNeeds([]);
    setErrors({});
    setStatus("idle");
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="nw-rise"
        style={{
          minHeight: 520,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 18,
          animationDuration: ".5s",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: 88,
            height: 88,
            borderRadius: 26,
            background: "var(--success-t)",
            color: "var(--success)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 40,
            fontWeight: 800,
          }}
        >
          ✓
        </span>
        <h2 style={{ margin: "8px 0 0", fontSize: "clamp(28px,2.8vw,40px)", fontWeight: 800, letterSpacing: "-0.04em" }}>
          Thank you for your message!
        </h2>
        <p className="nw-lead" style={{ maxWidth: "40ch" }}>
          We will get back to you soon, usually within one working day.
        </p>
        <button type="button" onClick={reset} className="nw-btn nw-btn--outline" style={{ marginTop: 8, height: 52, padding: "0 22px", fontSize: 16 }}>
          Send another message
        </button>
      </div>
    );
  }

  const field = (id: keyof Values, label: string, type: string, required: boolean, autoComplete: string, full = false) => {
    const err = errors[id];
    return (
      <div key={id} style={{ display: "flex", flexDirection: "column", gap: 8, gridColumn: full ? "1 / -1" : "auto" }}>
        <label htmlFor={`f-${id}`} className="nw-field-label">
          {label}
          <small>{required ? "*" : "Optional"}</small>
        </label>
        <input
          id={`f-${id}`}
          name={id}
          type={type}
          autoComplete={autoComplete}
          value={values[id]}
          onChange={set(id)}
          aria-invalid={!!err}
          aria-describedby={err ? `e-${id}` : undefined}
          aria-required={required}
          readOnly={busy}
          className="nw-field"
        />
        {err && (
          <span id={`e-${id}`} style={{ fontSize: 14, color: "var(--danger)", fontWeight: 500 }}>
            {err}
          </span>
        )}
      </div>
    );
  };

  return (
    <form noValidate onSubmit={submit} aria-labelledby="form-h" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <h2 id="form-h" style={{ margin: 0, fontSize: "clamp(28px,2.6vw,38px)", fontWeight: 800, letterSpacing: "-0.04em" }}>
          Send us a message
        </h2>
        <p style={{ margin: 0, fontSize: 17, color: "var(--ink-2)" }}>Tell us a little about your project and we&apos;ll be in touch.</p>
      </div>

      {status === "invalid" && errCount > 0 && (
        <div role="alert" className="nw-alert">
          <span aria-hidden="true" style={{ fontWeight: 800 }}>
            !
          </span>
          <span>
            <strong>{errCount === 1 ? "1 field needs attention." : `${errCount} fields need attention.`}</strong> Check the
            highlighted fields below.
          </span>
        </div>
      )}
      {status === "error" && (
        <div role="alert" className="nw-alert">
          <span aria-hidden="true" style={{ fontWeight: 800 }}>
            !
          </span>
          <span style={{ color: "var(--ink)" }}>
            <strong style={{ color: "var(--danger)" }}>Your message wasn&apos;t sent.</strong> Something went wrong on our side.
            Your details are still here, so you can try again, or email{" "}
            <a href={`mailto:${company.emails[0]}`} style={{ color: "var(--danger)", textDecoration: "underline" }}>
              {company.emails[0]}
            </a>
            .
          </span>
        </div>
      )}

      {/* Spam trap: hidden from people and screen readers; bots that fill it are ignored. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))", gap: 18 }}>
        {field("name", "Full name", "text", true, "name")}
        {field("email", "Email address", "email", true, "email")}
        {field("company", "Company name", "text", false, "organization", true)}
      </div>

      <fieldset style={{ margin: 0, padding: 0, border: 0, display: "flex", flexDirection: "column", gap: 10 }}>
        <legend className="nw-field-label" style={{ padding: 0, marginBottom: 10 }}>
          What do you need? <small>Optional</small>
        </legend>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {projectNeeds.map((label) => {
            const on = needs.includes(label);
            return (
              <button
                key={label}
                type="button"
                aria-pressed={on}
                onClick={() => setNeeds((n) => (on ? n.filter((x) => x !== label) : [...n, label]))}
                className="nw-pill-btn"
                style={{
                  padding: "0 14px",
                  border: `1px solid ${on ? "var(--cyan)" : "var(--line-2)"}`,
                  background: on ? "var(--cyan-t)" : "transparent",
                  color: on ? "var(--cyan)" : "var(--ink-2)",
                }}
              >
                <span aria-hidden="true" style={{ fontSize: 13 }}>
                  {on ? "✓" : "+"}
                </span>
                {label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <label htmlFor="f-message" className="nw-field-label">
          Message<small>*</small>
        </label>
        <textarea
          id="f-message"
          name="message"
          rows={6}
          value={values.message}
          onChange={set("message")}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "e-message" : undefined}
          aria-required
          readOnly={busy}
          placeholder="What are you building, who is it for, and is there a timeline?"
          className="nw-field"
        />
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 14 }}>
          {errors.message && (
            <span id="e-message" style={{ color: "var(--danger)", fontWeight: 500 }}>
              {errors.message}
            </span>
          )}
          <span style={{ marginLeft: "auto", fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-3)" }}>
            {values.message.length} characters
          </span>
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        <p style={{ margin: 0, fontSize: 14, color: "var(--ink-3)" }}>
          * Required. We only use your details to reply. See our{" "}
          <Link href="/privacy" style={{ textDecoration: "underline" }}>
            Privacy Policy
          </Link>
          .
        </p>
        <button
          type="submit"
          aria-disabled={busy}
          className="nw-btn nw-btn--primary"
          style={{ padding: "0 26px", cursor: busy ? "progress" : "pointer", opacity: busy ? 0.8 : 1 }}
        >
          {busy && <span aria-hidden="true" className="nw-spinner" />}
          {busy ? "Sending…" : status === "error" ? "Try again →" : "Send message →"}
        </button>
      </div>
      <p aria-live="polite" className="nw-sr">
        {busy ? "Sending your message" : status === "error" ? "Your message was not sent" : ""}
      </p>
    </form>
  );
}
