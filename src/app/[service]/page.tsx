import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ArrowRight, Package } from "lucide-react";
import { getService, serviceSlugs, services } from "@/content/services";
import { getProjects } from "@/content/portfolio";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { PortfolioCard } from "@/components/PortfolioCard";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CTASection } from "@/components/sections/CTASection";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs().map((service) => ({ service }));
}

type Props = { params: Promise<{ service: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getService(slug);
  if (!service) return buildMetadata({ path: `/${slug}` });
  return buildMetadata({
    title: service.seoTitle.replace(` | Content Mesh Studios`, ""),
    description: service.seoDescription,
    path: `/${service.slug}`,
    keywords: service.keywords,
  });
}

export default async function ServicePage({ params }: Props) {
  const { service: slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const Icon = service.icon;
  const portfolioProjects = getProjects(service.portfolioSlugs);
  const otherServices = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: service.name,
            description: service.seoDescription,
            path: `/${service.slug}`,
          }),
          faqSchema(service.faqs),
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-neutral-200 dark:border-neutral-800">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-[-30%] h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-brand-500/15 blur-[120px]" />
        </div>
        <div className="container py-16 sm:py-20">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: service.name, path: `/${service.slug}` },
            ]}
          />
          <div className="mt-8 max-w-3xl">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
              <Icon className="h-7 w-7" />
            </div>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
              {service.hero}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
              {service.summary}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" size="lg">
                Book Discovery Call
              </Button>
              <Button href="/portfolio" size="lg" variant="outline">
                View Portfolio
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <Section>
        <SectionHeading
          eyebrow="Benefits"
          title="Why choose this service"
          description={`The advantages of ${service.name.toLowerCase()} with Content Mesh Studios.`}
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {service.benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-3xl border border-neutral-200 bg-white p-7 dark:border-neutral-800 dark:bg-neutral-900"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-500/15 text-accent-600 dark:text-accent-400">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-neutral-900 dark:text-white">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section className="bg-neutral-50/50 dark:bg-neutral-900/30">
        <SectionHeading
          eyebrow="Process"
          title="How we work"
          description="A clear, collaborative process from first call to final delivery."
        />
        <div className="mx-auto mt-14 max-w-3xl space-y-2">
          {service.process.map((step, i) => (
            <div
              key={step.title}
              className="flex gap-5 rounded-3xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-600 font-display text-lg font-bold text-white">
                {i + 1}
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Deliverables */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Badge>
              <Package className="h-3.5 w-3.5" /> Deliverables
            </Badge>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
              What you receive
            </h2>
            <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-300">
              Every {service.shortName.toLowerCase()} project ships
              production-ready and optimized for your channels.
            </p>
            <Button href="/contact" className="mt-8">
              Get a tailored quote <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-neutral-200 bg-white p-4 text-sm font-medium text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Portfolio examples */}
      {portfolioProjects.length > 0 && (
        <Section className="bg-neutral-50/50 dark:bg-neutral-900/30">
          <SectionHeading
            eyebrow="Portfolio"
            title="Examples of our work"
            description="A few projects that showcase what's possible."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {portfolioProjects.map((project) => (
              <PortfolioCard key={project.slug} project={project} />
            ))}
          </div>
        </Section>
      )}

      {/* FAQ */}
      <Section>
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, answered"
          description={`Common questions about ${service.name.toLowerCase()}.`}
        />
        <div className="mt-12">
          <FAQAccordion faqs={service.faqs} />
        </div>
      </Section>

      {/* Related services */}
      <Section className="bg-neutral-50/50 dark:bg-neutral-900/30">
        <SectionHeading eyebrow="Explore" title="Other services" />
        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {otherServices.map((s) => {
            const SIcon = s.icon;
            return (
              <Link
                key={s.slug}
                href={`/${s.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-5 transition-colors hover:border-brand-300 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-brand-700"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
                  <SIcon className="h-5 w-5" />
                </div>
                <span className="font-display font-semibold text-neutral-900 dark:text-white">
                  {s.shortName}
                </span>
                <ArrowRight className="ml-auto h-4 w-4 text-neutral-400 transition-transform group-hover:translate-x-1" />
              </Link>
            );
          })}
        </div>
      </Section>

      <CTASection
        headline={service.cta.headline}
        subline={service.cta.subline}
        source={`service-${service.slug}`}
      />
    </>
  );
}
