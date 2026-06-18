"use client";

import { useState } from "react";
import { Check, Loader2, Send } from "lucide-react";
import { serviceNav } from "@/lib/site";

const budgets = [
  "Under $5k",
  "$5k – $15k",
  "$15k – $50k",
  "$50k+",
  "Not sure yet",
];

export function ContactForm() {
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
        body: JSON.stringify({ type: "contact", ...data }),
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
      <div className="rounded-3xl border border-accent-500/30 bg-accent-500/5 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent-500/15">
          <Check className="h-7 w-7 text-accent-600 dark:text-accent-400" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold text-neutral-900 dark:text-white">
          Thanks — we&apos;ll be in touch shortly.
        </h3>
        <p className="mt-2 text-neutral-600 dark:text-neutral-300">
          We typically respond within one business day to schedule your
          discovery call.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" required placeholder="Jane Doe" />
        <Field
          label="Work email"
          name="email"
          type="email"
          required
          placeholder="jane@company.com"
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Company" name="company" placeholder="Acme Inc." />
        <div>
          <FieldLabel>Service of interest</FieldLabel>
          <select
            name="service"
            defaultValue=""
            className="h-12 w-full rounded-xl border border-white/50 bg-white/70 backdrop-blur-sm px-4 text-sm text-neutral-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 dark:border-white/10 dark:bg-white/[0.06] dark:text-white"
          >
            <option value="" disabled>
              Select a service
            </option>
            {serviceNav.map((s) => (
              <option key={s.href} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Not sure / Other">Not sure / Other</option>
          </select>
        </div>
      </div>
      <div>
        <FieldLabel>Estimated budget</FieldLabel>
        <div className="flex flex-wrap gap-2">
          {budgets.map((b, i) => (
            <label key={b} className="cursor-pointer">
              <input
                type="radio"
                name="budget"
                value={b}
                defaultChecked={i === 0}
                className="peer sr-only"
              />
              <span className="inline-block rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 transition-colors peer-checked:border-brand-500 peer-checked:bg-brand-500/10 peer-checked:text-brand-700 dark:border-neutral-700 dark:text-neutral-300 dark:peer-checked:text-brand-300">
                {b}
              </span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <FieldLabel>Tell us about your project</FieldLabel>
        <textarea
          name="message"
          rows={4}
          required
          placeholder="What are you looking to create, and what's your timeline?"
          className="w-full rounded-xl border border-white/50 bg-white/70 backdrop-blur-sm px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 dark:border-white/10 dark:bg-white/[0.06] dark:text-white"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 text-sm font-semibold text-white transition-all hover:bg-brand-700 hover:shadow-glow disabled:opacity-60 sm:w-auto"
      >
        {status === "loading" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <>
            Book my discovery call <Send className="h-4 w-4" />
          </>
        )}
      </button>
      {status === "error" && (
        <p className="text-sm text-red-500">
          Something went wrong. Please email us directly and we&apos;ll sort it out.
        </p>
      )}
      <p className="text-xs text-neutral-500">
        By submitting, you agree to be contacted about your inquiry. We never
        share your information.
      </p>
    </form>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="mb-1.5 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
      {children}
    </label>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <FieldLabel>
        {label}
        {required && <span className="text-brand-600"> *</span>}
      </FieldLabel>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="h-12 w-full rounded-xl border border-white/50 bg-white/70 backdrop-blur-sm px-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 dark:border-white/10 dark:bg-white/[0.06] dark:text-white"
      />
    </div>
  );
}
