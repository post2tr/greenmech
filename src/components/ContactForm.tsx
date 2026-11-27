"use client";

import { useState } from "react";

export default function ContactForm() {
  const [fields, setFields] = useState({ name: "", company: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const inputClass =
    "w-full px-4 py-3 rounded-lg border border-[#B4CCDE] bg-white text-[#0C1826] placeholder-[#5B7A94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B72B8] focus-visible:border-[#1B72B8] text-base sm:text-sm transition-colors";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      if (res.ok) {
        setStatus("success");
        setFields({ name: "", company: "", email: "", phone: "", message: "" });
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMsg(data.error || "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center justify-center py-16 text-center space-y-3"
      >
        <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center" aria-hidden="true">
          <svg aria-hidden="true" className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="text-[#2A4262] font-semibold text-lg">Message sent!</p>
        <p className="text-[#4A6B8C] text-sm">We&apos;ll get back to you within 24 business hours.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 text-sm text-[#1B72B8] underline underline-offset-2 hover:text-[#0C1826] transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-5 [color-scheme:light]" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-[#2A4262] mb-1.5">
            Full Name <span className="text-[#F47920]" aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name…"
            className={inputClass}
            value={fields.name}
            onChange={(e) => setFields((f) => ({ ...f, name: e.target.value }))}
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-semibold text-[#2A4262] mb-1.5">Company</label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Your company…"
            className={inputClass}
            value={fields.company}
            onChange={(e) => setFields((f) => ({ ...f, company: e.target.value }))}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-[#2A4262] mb-1.5">
            Email <span className="text-[#F47920]" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            required
            autoComplete="email"
            spellCheck={false}
            placeholder="your@email.com…"
            className={inputClass}
            value={fields.email}
            onChange={(e) => setFields((f) => ({ ...f, email: e.target.value }))}
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-[#2A4262] mb-1.5">Phone</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 00000 00000…"
            className={inputClass}
            value={fields.phone}
            onChange={(e) => setFields((f) => ({ ...f, phone: e.target.value }))}
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-[#2A4262] mb-1.5">
          Message <span className="text-[#F47920]" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="Describe your machining requirements, material, quantity, tolerances…"
          className={`${inputClass} resize-none`}
          value={fields.message}
          onChange={(e) => setFields((f) => ({ ...f, message: e.target.value }))}
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-700 font-medium">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full py-4 bg-[#F47920] text-[#071523] font-bold rounded-lg hover:bg-[#D36410] transition-[background-color,box-shadow,opacity] duration-200 hover:shadow-xl hover:shadow-[#F47920]/20 text-base tracking-wider disabled:opacity-60 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2.5"
        style={{ fontFamily: "var(--font-rajdhani)", textWrap: "balance" }}
      >
        {status === "sending" && (
          <svg aria-hidden="true" className="w-4 h-4 animate-spin motion-reduce:animate-none" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-85" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
        )}
        <span>{status === "sending" ? "SENDING…" : "SEND MESSAGE"}</span>
      </button>
      <p className="text-center text-xs text-[#4A6B8C]">We respond within 24 business hours.</p>
    </form>
  );
}
