"use client";

import { useEffect, useRef, useState } from "react";

type Option = { value: string; label: string };
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; message: string };

export function EnquiryForm({
  interests,
  defaultInterest,
  compact = false,
}: {
  interests: Option[];
  defaultInterest?: string;
  compact?: boolean;
}) {
  const interestRef = useRef<HTMLSelectElement>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  // Pre-select the interest from ?interest= after hydration, so the form itself can be server-rendered.
  useEffect(() => {
    if (defaultInterest || !interestRef.current) return;
    const fromUrl = new URLSearchParams(window.location.search).get("interest");
    if (
      fromUrl &&
      [...interestRef.current.options].some((o) => o.value === fromUrl)
    ) {
      interestRef.current.value = fromUrl;
    }
  }, [defaultInterest]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, page: window.location.pathname }),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok)
        throw new Error(
          body.error || "Something went wrong. Please try again.",
        );
      form.reset();
      setStatus({ kind: "sent" });
    } catch (err) {
      setStatus({
        kind: "error",
        message: err instanceof Error ? err.message : "Something went wrong.",
      });
    }
  }

  if (status.kind === "sent") {
    return (
      <div
        role="status"
        className="rounded-2xl bg-brand-50 p-8 text-center ring-1 ring-brand-100"
      >
        <p className="font-display text-xl font-semibold text-brand-800">
          Thank you — we&apos;ve received your enquiry.
        </p>
        <p className="mt-2 text-sm text-muted">
          Our team will get back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="btn-outline mt-6"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate={false}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Your name *</span>
          <input name="name" required autoComplete="name" className="field" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Work email *</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="field"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Phone</span>
          <input name="phone" type="tel" autoComplete="tel" className="field" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Company *</span>
          <input
            name="company"
            required
            autoComplete="organization"
            className="field"
          />
        </label>
        {!compact && (
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">Job title</span>
            <input
              name="jobTitle"
              autoComplete="organization-title"
              className="field"
            />
          </label>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">
            Area of interest
          </span>
          <select
            ref={interestRef}
            name="interest"
            defaultValue={defaultInterest ?? ""}
            className="field"
          >
            <option value="">Select…</option>
            {interests.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
            <option value="other">Something else</option>
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">
            Number of participants
          </span>
          <select name="teamSize" defaultValue="" className="field">
            <option value="">Select…</option>
            <option>1–10</option>
            <option>11–50</option>
            <option>51–200</option>
            <option>200+</option>
          </select>
        </label>
        {!compact && (
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">
              Preferred delivery
            </span>
            <select name="deliveryMode" defaultValue="" className="field">
              <option value="">Select…</option>
              <option>Onsite at your office</option>
              <option>Virtual instructor-led</option>
              <option>Blended</option>
              <option>Not sure yet</option>
            </select>
          </label>
        )}
      </div>

      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">
          Training goals, roles or timelines
        </span>
        <textarea
          name="message"
          rows={compact ? 2 : 4}
          className="field resize-y"
        />
      </label>

      {/* Honeypot: hidden from people, filled by bots. */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status.kind === "error" && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="btn-brand w-full disabled:opacity-60 sm:w-auto"
      >
        {status.kind === "sending" ? "Sending…" : "Request a proposal"}
      </button>
    </form>
  );
}
