import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center">
      <div className="container text-center">
        <p className="font-display text-7xl font-bold text-brand-600 dark:text-brand-400">
          404
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold text-neutral-900 dark:text-white">
          This scene didn&apos;t make the cut
        </h1>
        <p className="mx-auto mt-4 max-w-md text-neutral-600 dark:text-neutral-300">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s
          get you back on track.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/">Back to home</Button>
          <Button href="/portfolio" variant="outline">
            View portfolio
          </Button>
        </div>
      </div>
    </section>
  );
}
