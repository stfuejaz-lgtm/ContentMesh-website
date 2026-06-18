import Link from "next/link";
import { Button } from "../ui/Button";
import { LeadCaptureForm } from "../forms/LeadCaptureForm";

export function CTASection({
  headline = "Ready to produce video at the speed of AI?",
  subline = "Book a free discovery call and we'll map a production plan tailored to your goals — no commitment.",
  source = "final-cta",
  showForm = true,
}: {
  headline?: string;
  subline?: string;
  source?: string;
  showForm?: boolean;
}) {
  return (
    <section className="py-20 sm:py-28">
      <div className="container">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-700 via-brand-800 to-accent-700 px-6 py-16 text-center shadow-glow ring-1 ring-white/15 sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-brand-400/30 blur-3xl" />
            <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-accent-400/30 blur-3xl" />
            {/* Glass sheen */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent" />
          </div>
          <div className="relative">
            <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              {headline}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-brand-100">
              {subline}
            </p>

            {showForm ? (
              <div className="mt-10">
                <LeadCaptureForm source={source} />
                <p className="mt-4 text-sm text-brand-200">
                  Or{" "}
                  <Link href="/contact" className="font-semibold text-white underline underline-offset-4">
                    book a full discovery call
                  </Link>
                </p>
              </div>
            ) : (
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button
                  href="/contact"
                  size="lg"
                  variant="secondary"
                  className="w-full bg-white text-brand-700 hover:bg-neutral-100 sm:w-auto"
                >
                  Book Discovery Call
                </Button>
                <Button
                  href="/portfolio"
                  size="lg"
                  variant="outline"
                  className="w-full border-white/30 text-white hover:bg-white/10 sm:w-auto"
                >
                  View Portfolio
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
