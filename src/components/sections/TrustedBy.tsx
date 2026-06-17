import { trustedBy } from "@/content/testimonials";

export function TrustedBy() {
  return (
    <section className="border-y border-neutral-200 bg-neutral-50/50 py-12 dark:border-neutral-800 dark:bg-neutral-900/30">
      <div className="container">
        <p className="text-center text-sm font-medium uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          Trusted by brands, startups & creators
        </p>
        <div className="relative mt-8 overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-16">
            {[...trustedBy, ...trustedBy].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="whitespace-nowrap font-display text-xl font-bold tracking-tight text-neutral-400 transition-colors hover:text-neutral-700 dark:text-neutral-600 dark:hover:text-neutral-300"
              >
                {name}
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-neutral-50/90 to-transparent dark:from-neutral-950/90" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-neutral-50/90 to-transparent dark:from-neutral-950/90" />
        </div>
      </div>
    </section>
  );
}
