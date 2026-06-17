"use client";

import { useState } from "react";
import { Check, Loader2, ArrowRight } from "lucide-react";

/**
 * Compact inline lead capture used inside CTA sections across the site.
 */
export function LeadCaptureForm({ source = "cta" }: { source?: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle"
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "lead", source, ...data }),
      });
      if (!res.ok) throw new Error();
      setStatus("done");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p className="flex items-center justify-center gap-2 rounded-2xl bg-white/10 px-5 py-4 text-sm font-medium text-white">
        <Check className="h-4 w-4" /> Got it! We&apos;ll reach out within one
        business day.
      </p>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto flex w-full max-w-xl flex-col gap-3 sm:flex-row"
    >
      <input
        name="name"
        required
        placeholder="Your name"
        aria-label="Your name"
        className="h-12 w-full rounded-full border border-white/20 bg-white/10 px-5 text-sm text-white placeholder:text-white/60 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
      />
      <input
        name="email"
        type="email"
        required
        placeholder="Work email"
        aria-label="Work email"
        className="h-12 w-full rounded-full border border-white/20 bg-white/10 px-5 text-sm text-white placeholder:text-white/60 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-brand-700 transition-colors hover:bg-neutral-100 disabled:opacity-60"
      >
        {status === "loading" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <>
            Get started <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
      {status === "error" && (
        <p className="text-xs text-white/80">Something went wrong. Try again.</p>
      )}
    </form>
  );
}
