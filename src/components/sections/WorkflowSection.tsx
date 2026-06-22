import { Section, SectionHeading } from "../ui/Section";
import { Compass, PenLine, Clapperboard, Send } from "lucide-react";

const steps = [
  {
    icon: Compass,
    title: "Discovery & Strategy",
    description:
      "We map your goals, audience and brand voice, then define the formats and channels that will move your metrics.",
  },
  {
    icon: PenLine,
    title: "Creative & Scripting",
    description:
      "Scripts, storyboards and shot lists engineered for retention and conversion — approved before a frame is made.",
  },
  {
    icon: Clapperboard,
    title: "AI Production",
    description:
      "We generate footage with Veo, Runway and Kling, then direct it scene by scene for consistency and craft.",
  },
  {
    icon: Send,
    title: "Edit & Delivery",
    description:
      "Professional editing, AI voice, licensed music and color — delivered in every format you need to launch.",
  },
];

export function WorkflowSection() {
  return (
    <Section
      id="workflow"
      className="border-y border-white/10 bg-gradient-to-br from-accent-800 via-accent-900 to-accent-950 text-white"
    >
      <SectionHeading
        eyebrow="Workflow"
        title={<span className="text-white">From brief to broadcast in 4 steps</span>}
        description={
          <span className="text-neutral-300">
            A streamlined, AI-native pipeline that keeps you in control at every
            stage.
          </span>
        }
      />
      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <div key={step.title} className="relative">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-500/20 text-brand-300">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="font-display text-5xl font-bold text-white/10">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                {step.description}
              </p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
