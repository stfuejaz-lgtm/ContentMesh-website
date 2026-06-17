import { Sparkles, Play, Star } from "lucide-react";
import { Button } from "../ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradients */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-brand-500/20 blur-[120px] dark:bg-brand-600/25" />
        <div className="absolute right-[-5%] top-[20%] h-[400px] w-[400px] rounded-full bg-accent-500/15 blur-[100px]" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.4] dark:opacity-[0.25]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(120,120,150,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(120,120,150,0.08) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 75%)",
        }}
      />

      <div className="container py-24 text-center sm:py-32">
        <div className="mx-auto inline-flex animate-fade-in items-center gap-2 rounded-full border border-neutral-200 bg-white/70 px-4 py-1.5 text-sm font-medium text-neutral-700 backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-300">
          <Sparkles className="h-4 w-4 text-brand-500" />
          AI Filmmaking Workflows · Veo · Runway · Kling · Gemini
        </div>

        <h1 className="mx-auto mt-7 max-w-4xl animate-fade-up font-display text-4xl font-bold leading-[1.05] tracking-tight text-neutral-900 dark:text-white sm:text-6xl md:text-7xl">
          AI Video Production
          <span className="block bg-gradient-to-r from-brand-600 via-brand-500 to-accent-500 bg-clip-text text-transparent">
            Agency
          </span>
        </h1>

        <p
          className="mx-auto mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-xl"
          style={{ animationDelay: "80ms" }}
        >
          Documentaries, commercials, YouTube content, and social videos created
          with cutting-edge AI filmmaking workflows — at a fraction of the time
          and cost.
        </p>

        <div
          className="mt-9 flex animate-fade-up flex-col items-center justify-center gap-3 sm:flex-row"
          style={{ animationDelay: "160ms" }}
        >
          <Button href="/contact" size="lg" className="w-full sm:w-auto">
            Book Discovery Call
          </Button>
          <Button
            href="/portfolio"
            size="lg"
            variant="outline"
            className="w-full sm:w-auto"
          >
            <Play className="h-4 w-4 fill-current" /> View Portfolio
          </Button>
        </div>

        <div
          className="mt-10 flex animate-fade-up flex-col items-center justify-center gap-4 text-sm text-neutral-500 dark:text-neutral-400 sm:flex-row sm:gap-8"
          style={{ animationDelay: "240ms" }}
        >
          <div className="flex items-center gap-1.5">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-amber-400 text-amber-400"
                />
              ))}
            </div>
            <span className="font-medium text-neutral-700 dark:text-neutral-300">
              5.0 from 40+ brands
            </span>
          </div>
          <span className="hidden h-4 w-px bg-neutral-300 dark:bg-neutral-700 sm:block" />
          <span>1–3 week delivery</span>
          <span className="hidden h-4 w-px bg-neutral-300 dark:bg-neutral-700 sm:block" />
          <span>Up to 70% lower cost</span>
        </div>
      </div>
    </section>
  );
}
