import { Star } from "lucide-react";
import { Section, SectionHeading } from "../ui/Section";
import { testimonials } from "@/content/testimonials";

export function TestimonialsSection() {
  return (
    <Section className="bg-neutral-50/50 dark:bg-neutral-900/30">
      <SectionHeading
        eyebrow="Testimonials"
        title="What our clients say"
        description="Brands, startups and creators trust Content Mesh Studios to deliver video that performs."
      />
      <div className="mt-14 columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6">
        {testimonials.map((t) => (
          <figure
            key={`${t.author}-${t.company}`}
            className="break-inside-avoid rounded-3xl border border-neutral-200 bg-white p-7 dark:border-neutral-800 dark:bg-neutral-900"
          >
            <div className="flex gap-0.5">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <blockquote className="mt-4 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-200">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white">
                {t.author
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                  {t.author}
                </p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  {t.role}, {t.company}
                </p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
