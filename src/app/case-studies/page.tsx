import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { caseStudies } from "@/content/case-studies";
import { CTASection } from "@/components/sections/CTASection";

export const metadata = buildMetadata({
  title: "Case Studies — AI Video Production Results",
  description:
    "Real AI video production case studies from Content Mesh Studios: documentary, commercial and YouTube growth campaigns with measurable results.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <section className="border-b border-neutral-200 py-16 dark:border-neutral-800 sm:py-20">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Case Studies", path: "/case-studies" },
            ]}
          />
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
              Case Studies
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
              Results, not just renders
            </h1>
            <p className="mt-5 text-lg text-neutral-600 dark:text-neutral-300">
              Deep dives into how AI video production moved real metrics — views,
              ROAS, retention and pipeline — for brands and startups.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container space-y-8">
          {caseStudies.map((study, i) => (
            <Link
              key={study.slug}
              href={`/case-studies/${study.slug}`}
              className="group grid overflow-hidden rounded-[2rem] border border-neutral-200 bg-white transition-all duration-300 hover:shadow-card dark:border-neutral-800 dark:bg-neutral-900 lg:grid-cols-2"
            >
              <div
                className={`relative aspect-[16/10] overflow-hidden lg:aspect-auto ${
                  i % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={study.heroImage}
                  alt={study.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                  {study.service} · {study.industry}
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold leading-snug text-neutral-900 dark:text-white sm:text-3xl">
                  {study.title}
                </h2>
                <p className="mt-4 text-neutral-600 dark:text-neutral-300">
                  {study.summary}
                </p>
                <div className="mt-6 flex flex-wrap gap-6">
                  {study.metrics.slice(0, 3).map((m) => (
                    <div key={m.label}>
                      <p className="font-display text-2xl font-bold text-neutral-900 dark:text-white">
                        {m.value}
                      </p>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
                <span className="mt-7 inline-flex items-center gap-1 text-sm font-semibold text-neutral-900 dark:text-white">
                  Read full case study
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTASection source="case-studies" />
    </>
  );
}
