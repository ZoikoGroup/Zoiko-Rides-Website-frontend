import {
  Accessibility,
  Box,
  CalendarClock,
  Clock,
  CreditCard,
  Cpu,
  LayoutGrid,
  Shield,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { IconBadge, SectionIntro } from "./shared";

const PROBLEMS = [
  {
    Icon: LayoutGrid,
    title: "Fragmented supply",
    description:
      "Drivers and fleets can operate without a common demand, quality and settlement layer. We're designed to aggregate eligible supply without requiring one ownership model.",
  },
  {
    Icon: Clock,
    title: "Uncertain availability",
    description:
      "Riders need to know whether an appropriate ride is actually available. Serviceability and capacity are resolved before we make a booking promise.",
  },
  {
    Icon: CalendarClock,
    title: "Weak advance-booking confidence",
    description:
      "Scheduled and airport trips carry different risk than an immediate ride. Capacity-assurance logic treats advance demand as its own operational problem.",
  },
  {
    Icon: Shield,
    title: "Inconsistent partner quality",
    description:
      "Different fleets and supply partners perform differently. Quality signals are designed to influence eligibility and allocation, with evidence and appealability.",
  },
  {
    Icon: CreditCard,
    title: "Opaque trip economics",
    description:
      "Passenger pricing, driver/fleet earnings and platform economics get confused when treated as one number. Our architecture keeps them logically separate.",
  },
  {
    Icon: Accessibility,
    title: "Accessibility gaps",
    description:
      "Mobility products often assume an average rider. We treat accessibility requirements as a first-class product input, not an afterthought.",
  },
  {
    Icon: Box,
    title: "Jurisdiction complexity",
    description:
      "Ride-hailing rules differ by market. The platform is designed to express local product, disclosure and commercial rules as governed policy.",
  },
  {
    Icon: Cpu,
    title: "Unaccountable automation",
    description:
      "Matching and allocation decisions can materially affect people. Decision records, explanations and human escalation are designed into the automation itself.",
  },
];

export function ProblemSection() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionIntro
            eyebrow="Problem & design intent"
            heading="The problems we're designed to solve"
            description="These are the problems the platform is built around — not a claim that every one is already solved in every market."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROBLEMS.map((problem) => (
              <div
                key={problem.title}
                className="h-full rounded-2xl border border-brand-navy/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-lg hover:shadow-brand-blue/10"
              >
                <IconBadge Icon={problem.Icon} />
                <p className="mt-4 font-semibold text-brand-navy">{problem.title}</p>
                <p className="mt-2 text-sm text-brand-navy/60">{problem.description}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
