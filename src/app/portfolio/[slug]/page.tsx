import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Target, Workflow, TrendingUp, Building2 } from "lucide-react";
import { getProject, portfolio } from "@/content/portfolio";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { videoSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { VideoEmbed } from "@/components/VideoEmbed";
import { Badge } from "@/components/ui/Badge";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PortfolioCard } from "@/components/PortfolioCard";
import { CTASection } from "@/components/sections/CTASection";

export const dynamicParams = false;

export function generateStaticParams() {
  return portfolio.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return buildMetadata({ path: `/portfolio/${slug}` });
  return buildMetadata({
    title: `${project.title} — ${project.category} Case`,
    description: `${project.objective} ${project.result}`,
    path: `/portfolio/${project.slug}`,
    image: project.thumbnail,
  });
}

export default async function PortfolioDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = portfolio.filter((p) => p.slug !== project.slug).slice(0, 3);

  const fields = [
    { icon: Building2, label: "Industry", value: project.industry },
    { icon: Target, label: "Objective", value: project.objective },
    { icon: Workflow, label: "Workflow Used", value: project.workflow },
    { icon: TrendingUp, label: "Result", value: project.result },
  ];

  return (
    <>
      <JsonLd
        data={videoSchema({
          name: project.title,
          description: project.objective,
          thumbnailUrl: project.thumbnail,
          uploadDate: project.uploadDate,
          embedUrl: `https://www.youtube.com/embed/${project.videoId}`,
        })}
      />

      <section className="border-b border-neutral-200 py-12 dark:border-neutral-800">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Portfolio", path: "/portfolio" },
              { name: project.title, path: `/portfolio/${project.slug}` },
            ]}
          />
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <Badge>{project.category}</Badge>
            {project.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
            {project.title}
          </h1>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container">
          <VideoEmbed
            videoId={project.videoId}
            thumbnail={project.thumbnail}
            title={project.title}
          />

          <div className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-2">
            {fields.map((field) => {
              const FIcon = field.icon;
              return (
                <div
                  key={field.label}
                  className="rounded-3xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className="flex items-center gap-2 text-brand-600 dark:text-brand-400">
                    <FIcon className="h-5 w-5" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      {field.label}
                    </span>
                  </div>
                  <p className="mt-3 leading-relaxed text-neutral-700 dark:text-neutral-300">
                    {field.value}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Section className="bg-neutral-50/50 dark:bg-neutral-900/30">
        <SectionHeading eyebrow="More work" title="Related projects" />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <PortfolioCard key={p.slug} project={p} />
          ))}
        </div>
      </Section>

      <CTASection source={`portfolio-${project.slug}`} />
    </>
  );
}
