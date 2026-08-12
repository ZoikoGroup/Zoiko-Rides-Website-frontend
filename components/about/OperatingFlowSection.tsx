import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STEPS = [
  {
    title: "Define the trip",
    description: "The rider enters pickup, destination and timing.",
  },
  {
    title: "Check serviceability",
    description: "The platform resolves market rules, available products and eligible supply.",
  },
  {
    title: "Present the choice",
    description: "The rider sees the ride options and trip information available for that journey.",
  },
  {
    title: "Match and operate",
    description:
      "Eligible drivers or transport partners are considered according to dispatch, quality, capability and policy rules.",
  },
  {
    title: "Complete and reconcile",
    description:
      "Trip, payment/settlement, support and evidence processes close the journey under the applicable market rules.",
  },
];

export function OperatingFlowSection() {
  return (
    <section className="bg-surface-muted">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-start">
          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-brand-navy/50">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-bold text-brand-blue sm:text-4xl">
              How does Zoiko Rides work?
            </h2>
            <p className="mt-4 max-w-xl text-brand-navy/60">
              A rider defines a trip; the platform checks market rules, eligible products and
              supply; the rider selects an available option; the platform matches eligible supply
              and supports the journey through completion, settlement and support. The exact
              products and experience depend on what&apos;s live in your location.
            </p>

            <div className="mt-8 divide-y divide-brand-navy/10">
              {STEPS.map((step, index) => (
                <div key={step.title} className="flex gap-4 py-4 first:pt-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-navy text-sm font-semibold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-brand-navy">{step.title}</p>
                    <p className="mt-1 text-sm text-brand-navy/60">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-72 w-full overflow-hidden rounded-3xl sm:h-[540px] lg:h-full">
            <Image src="/images/about/operating-flow.png" alt="" fill className="object-cover" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
