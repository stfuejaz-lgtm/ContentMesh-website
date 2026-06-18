import { Section, SectionHeading } from "../ui/Section";
import { Button } from "../ui/Button";
import { PortfolioCard } from "../PortfolioCard";
import { portfolio } from "@/content/portfolio";

export function PortfolioSection() {
  const featured = portfolio.slice(0, 3);
  return (
    <Section className="bg-white/40 backdrop-blur-2xl dark:bg-white/[0.02]">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          align="left"
          eyebrow="Portfolio"
          title="Work that performs"
          description="A selection of recent AI-produced documentaries, commercials and content campaigns."
          className="md:max-w-2xl"
        />
        <Button href="/portfolio" variant="outline" className="shrink-0">
          View full portfolio
        </Button>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((project) => (
          <PortfolioCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}
