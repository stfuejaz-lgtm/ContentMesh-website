import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

/**
 * Origami-style faceted brand mark in the ContentMesh colors
 * (orange / blue / cream). Drop a real export at /public/logo-mark.svg or
 * swap this for <Image src="/logo-mark.png" /> for the exact artwork.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("h-9 w-9", className)}
      role="img"
      aria-label="ContentMesh mark"
    >
      {/* folded diamond facets */}
      <polygon points="24,3 5,23 24,23" fill="#f15a22" />
      <polygon points="24,3 43,23 24,23" fill="#1c4c8b" />
      <polygon points="5,23 24,45 24,23" fill="#1c4c8b" />
      <polygon points="43,23 24,45 24,23" fill="#f1ead6" />
      {/* inner fold accents for paper depth */}
      <polygon points="24,23 14,34 24,34" fill="#d8470f" opacity="0.92" />
      <polygon points="24,23 34,34 24,34" fill="#193f70" opacity="0.92" />
      <polygon points="24,3 24,23 30,16" fill="#ffffff" opacity="0.18" />
    </svg>
  );
}

export function Logo({
  className,
  withText = true,
  tagline = false,
}: {
  className?: string;
  withText?: boolean;
  tagline?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-2.5", className)}
      aria-label={`${siteConfig.name} home`}
    >
      <LogoMark className="h-9 w-9 shrink-0 drop-shadow-sm transition-transform duration-300 group-hover:-rotate-6" />
      {withText && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-lg font-extrabold tracking-tight">
            <span className="text-brand-600 dark:text-brand-500">Content</span>
            <span className="text-accent-700 dark:text-accent-300">Mesh</span>
            <span className="text-accent-700 dark:text-accent-300">.</span>
          </span>
          {tagline && (
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400">
              AI Production Studios
            </span>
          )}
        </span>
      )}
    </Link>
  );
}
