import { Section, SectionHeading } from "../ui/Section";
import { Zap, DollarSign, Infinity as InfinityIcon, Target, RefreshCw, Globe } from "lucide-react";

const reasons = [
  {
    icon: Zap,
    title: "10x faster turnaround",
    description:
      "Months of pre-production, shooting and editing compressed into days — without sacrificing quality.",
  },
  {
    icon: DollarSign,
    title: "Up to 70% lower cost",
    description:
      "No locations, crews or reshoots. Reinvest the savings into more creative and more output.",
  },
  {
    icon: InfinityIcon,
    title: "Unlimited creative range",
    description:
      "Any location, era or scenario. If you can describe it, we can produce it.",
  },
  {
    icon: RefreshCw,
    title: "Test at scale",
    description:
      "Spin up dozens of hook and format variants to find your winner without new shoots.",
  },
  {
    icon: Target,
    title: "Built to convert",
    description:
      "Every frame serves a marketing objective — awareness, leads or sales — not just polish.",
  },
  {
    icon: Globe,
    title: "Distribution-ready",
    description:
      "Every aspect ratio, captions, thumbnails and metadata delivered with each project.",
  },
];

export function WhyAISection() {
  return (
    <Section id="why-ai">
      <SectionHeading
        eyebrow="Why AI Production"
        title="The economics of video, rewritten"
        description="AI doesn't just make video cheaper — it makes a fundamentally better creative process possible."
      />
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((reason) => {
          const Icon = reason.icon;
          return (
            <div
              key={reason.title}
              className="rounded-3xl border border-neutral-200 bg-white p-7 dark:border-neutral-800 dark:bg-neutral-900"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-neutral-900 dark:text-white">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {reason.description}
              </p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
