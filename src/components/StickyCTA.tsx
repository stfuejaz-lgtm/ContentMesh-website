"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

export function StickyCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 800);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (dismissed) return null;

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 transition-all duration-500 sm:bottom-5 sm:px-5",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0"
      )}
    >
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 border-t border-brand-500/30 bg-neutral-900/95 px-5 py-4 backdrop-blur-xl dark:bg-neutral-900/95 sm:rounded-2xl sm:border sm:shadow-glow">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">
            Ready to produce video at the speed of AI?
          </p>
          <p className="hidden truncate text-xs text-neutral-400 sm:block">
            Book a free discovery call — no commitment.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/contact"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-brand-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">Book a Call</span>
            <span className="sm:hidden">Book</span>
          </Link>
          <button
            type="button"
            aria-label="Dismiss"
            onClick={() => setDismissed(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-neutral-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
