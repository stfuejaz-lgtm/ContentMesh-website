import { Hero } from "@/components/sections/Hero";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { WhyAISection } from "@/components/sections/WhyAISection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { homepageFaqs } from "@/content/faqs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homepageFaqs)} />
      <Hero />
      <TrustedBy />
      <ServicesSection />
      <PortfolioSection />
      <CaseStudiesSection />
      <WorkflowSection />
      <WhyAISection />
      <TestimonialsSection />
      <FAQSection faqs={homepageFaqs} />
      <CTASection />
    </>
  );
}
