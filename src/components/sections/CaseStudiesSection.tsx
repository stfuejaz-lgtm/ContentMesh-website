import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Section, SectionHeading } from "../ui/Section";
import { caseStudies } from "@/content/case-studies";

export function CaseStudiesSection() {
  return (
    <Section id="case-studies">
      <SectionHeading
        eyebrow="Case Studies"
        title="Results, not just renders"
        description="Real campaigns, real metrics. See how AI production moved the numbers that matter."
      />
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {caseStudies.map((study) => (
          <Link
            key={study.slug}
            href={`/case-studies/${study.slug}`}
            className="group flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-card dark:border-neutral-800 dark:bg-neutral-900"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={study.heroImage}
                alt={study.title}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-white">
                <div>
                  <p className="text-3xl font-bold">{study.metrics[0].value}</p>
                  <p className="text-xs text-white/80">{study.metrics[0].label}</p>
                </div>
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">
                  {study.industry}
                </span>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                {study.service}
              </p>
              <h3 className="mt-2 font-display text-lg font-bold leading-snug text-neutral-900 dark:text-white">
                {study.title}
              </h3>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-neutral-900 dark:text-white">
                Read case study
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
