"use client";

import { useState } from "react";
import f from "./start-form.module.css";

const CONTACT_EMAIL = "contact@clea-solutions.ai";

export default function StartForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: get("name"),
          company: get("company"),
          email: get("email"),
          phone: get("phone"),
          description: get("description") || "(Left blank)",
          leave_blank: get("leave_blank"),
        }),
      });
      const json = await res.json().catch(() => ({ success: false }));
      setStatus(res.ok && json.success ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className={f.sent} role="status">
        <h3>Got it. I’ll write you back myself.</h3>
        <p>
          Within two business days, usually sooner. If it can’t wait, I’m at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
    );
  }

  return (
    <form className={f.form} onSubmit={send}>
      <label>
        Your name
        <input name="name" type="text" autoComplete="name" maxLength={200} required />
      </label>
      <label>
        Company
        <input name="company" type="text" autoComplete="organization" maxLength={200} />
      </label>
      <label>
        Work email
        <input name="email" type="email" autoComplete="email" maxLength={320} required />
      </label>
      <label>
        Phone, if you’d rather talk
        <input name="phone" type="tel" autoComplete="tel" maxLength={50} />
      </label>
      <label className={f.wide}>
        Which rep would you start with, and what keeps them at a desk?
        <textarea name="description" rows={4} maxLength={5000} placeholder="First name’s fine. So is “I’m not sure yet.”" />
      </label>
      {/* Bots fill this in. People never see it, and browsers have nothing to autofill it with. */}
      <input name="leave_blank" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className={f.trap} />
      <div className={f.wide}>
        <button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Set up the call"}
        </button>
        {status === "error" && (
          <p role="alert">
            That didn’t send. Email me at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and I’ll get it.
          </p>
        )}
      </div>
    </form>
  );
}
