import { Clock, CreditCard, Monitor, Package, Shield, Share2 } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { IconBadge, SectionIntro } from "./shared";

const FEATURES = [
  {
    Icon: Share2,
    title: "Partner-led supply network",
    description:
      "Built around qualified drivers and transport partners rather than a company-owned vehicle fleet.",
  },
  {
    Icon: Shield,
    title: "Quality-aware allocation",
    description: "Partner quality and service obligations can influence eligibility and dispatch.",
  },
  {
    Icon: Clock,
    title: "Reservation & capacity assurance",
    description:
      "Advance and airport journeys are treated as capacity-planning problems, not future-dated immediate rides.",
  },
  {
    Icon: CreditCard,
    title: "Separated economics",
    description:
      "Passenger pricing, driver/fleet earnings and platform economics stay governed but distinct.",
  },
  {
    Icon: Package,
    title: "Rules by market",
    description: "Product eligibility, commercial rules and disclosures resolve by jurisdiction.",
  },
  {
    Icon: Monitor,
    title: "Human-governed automation",
    description:
      "Automated matching comes with evidence, explanations and a defined route to human review where required.",
  },
];

export function FeatureGridSection() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionIntro
            eyebrow="Operating model"
            heading="What makes the model distinctive"
            description="Design choices, not claims of superiority over every alternative."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="h-full rounded-2xl bg-surface-muted p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <IconBadge Icon={feature.Icon} />
                <p className="mt-4 font-semibold text-brand-navy">{feature.title}</p>
                <p className="mt-2 text-sm text-brand-navy/60">{feature.description}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
