import { Section, SectionHeading } from "../ui/Section";
import { FAQAccordion } from "../FAQAccordion";
import type { Faq } from "@/content/faqs";

export function FAQSection({
  faqs,
  eyebrow = "FAQ",
  title = "Frequently asked questions",
  description = "Everything you need to know about working with an AI video production agency.",
}: {
  faqs: Faq[];
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <Section id="faq">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      <div className="mt-12">
        <FAQAccordion faqs={faqs} />
      </div>
    </Section>
  );
}
