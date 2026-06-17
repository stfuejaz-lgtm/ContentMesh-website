import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { CTASection } from "@/components/sections/CTASection";

export const metadata = buildMetadata({
  title: "Portfolio — AI Video Production Work",
  description:
    "Explore Content Mesh Studios' portfolio of AI-produced documentaries, commercials, YouTube content, explainers and social media videos.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <section className="border-b border-neutral-200 py-16 dark:border-neutral-800 sm:py-20">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Portfolio", path: "/portfolio" },
            ]}
          />
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
              Portfolio
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
              AI video that performs
            </h1>
            <p className="mt-5 text-lg text-neutral-600 dark:text-neutral-300">
              A selection of documentaries, commercials, channels and campaigns
              produced with AI filmmaking workflows — each built around a real
              business objective.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container">
          <PortfolioGrid />
        </div>
      </section>

      <CTASection
        headline="Have a project in mind?"
        subline="Tell us what you want to create and we'll show you what's possible."
        source="portfolio"
      />
    </>
  );
}
