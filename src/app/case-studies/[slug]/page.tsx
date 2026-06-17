import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Quote, ArrowRight } from "lucide-react";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { articleSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { VideoEmbed } from "@/components/VideoEmbed";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/sections/CTASection";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return buildMetadata({ path: `/case-studies/${slug}` });
  return buildMetadata({
    title: study.seoTitle.replace(" | Content Mesh Studios", ""),
    description: study.seoDescription,
    path: `/case-studies/${study.slug}`,
    image: study.heroImage,
    type: "article",
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <>
      <JsonLd
        data={articleSchema({
          title: study.title,
          description: study.seoDescription,
          path: `/case-studies/${study.slug}`,
          image: study.heroImage,
          datePublished: study.publishedAt,
          authorName: "Content Mesh Studios",
        })}
      />

      <section className="border-b border-neutral-200 py-12 dark:border-neutral-800">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Case Studies", path: "/case-studies" },
              { name: study.client, path: `/case-studies/${study.slug}` },
            ]}
          />
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
              <Link href={study.serviceHref} className="hover:underline">
                {study.service}
              </Link>{" "}
              · {study.industry}
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
              {study.title}
            </h1>
            <p className="mt-5 text-lg text-neutral-600 dark:text-neutral-300">
              {study.summary}
            </p>
          </div>
        </div>
      </section>

      {/* Metrics bar */}
      <section className="border-b border-neutral-200 bg-neutral-900 py-10 text-white dark:border-neutral-800">
        <div className="container grid grid-cols-2 gap-6 sm:grid-cols-4">
          {study.metrics.map((m) => (
            <div key={m.label} className="text-center">
              <p className="font-display text-3xl font-bold sm:text-4xl">
                {m.value}
              </p>
              <p className="mt-1 text-sm text-neutral-400">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container">
          <VideoEmbed
            videoId={study.videoId}
            thumbnail={study.heroImage}
            title={study.title}
          />
        </div>
      </section>

      <section className="pb-8">
        <div className="container">
          <div className="prose-content mx-auto max-w-3xl">
            <h2>The challenge</h2>
            <p>{study.challenge}</p>

            <h2>Our approach</h2>
            {study.approach.map((step) => (
              <div key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}

            <h2>The solution</h2>
            <p>{study.solution}</p>

            <h2>The results</h2>
            <p>{study.results}</p>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <Section>
        <figure className="mx-auto max-w-3xl rounded-[2rem] border border-neutral-200 bg-neutral-50 p-8 dark:border-neutral-800 dark:bg-neutral-900 sm:p-12">
          <Quote className="h-10 w-10 text-brand-500" />
          <blockquote className="mt-6 font-display text-xl font-medium leading-relaxed text-neutral-900 dark:text-white sm:text-2xl">
            “{study.testimonial.quote}”
          </blockquote>
          <figcaption className="mt-6 text-sm">
            <span className="font-semibold text-neutral-900 dark:text-white">
              {study.testimonial.author}
            </span>
            <span className="text-neutral-500 dark:text-neutral-400">
              {" "}
              — {study.testimonial.role}
            </span>
          </figcaption>
        </figure>

        <div className="mx-auto mt-10 flex max-w-3xl justify-center">
          <Button href={study.serviceHref} variant="outline">
            Explore {study.service} <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Section>

      <CTASection source={`case-study-${study.slug}`} />
    </>
  );
}
