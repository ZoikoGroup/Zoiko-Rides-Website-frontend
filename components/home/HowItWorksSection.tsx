import { LayoutGrid, MapPin, Navigation, Star } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STEPS = [
  {
    Icon: MapPin,
    title: "Tell us where you're headed",
    description: "Enter your pickup and destination on the site or in the app.",
  },
  {
    Icon: LayoutGrid,
    title: "Compare available rides",
    description: "See ride options and estimated fares for your specific trip.",
  },
  {
    Icon: Navigation,
    title: "Track your driver",
    description: "Watch your driver's route and ETA update in real time.",
  },
  {
    Icon: Star,
    title: "Arrive, then rate",
    description: "Pay in-app and rate your trip when you get there.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="bg-surface-muted">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="font-heading text-xs font-semibold uppercase tracking-widest text-brand-navy/50">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-bold text-brand-navy sm:text-4xl">
            From &ldquo;where to&rdquo; to &ldquo;we&apos;re here&rdquo;
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-brand-navy/10">
          {STEPS.map(({ Icon, title, description }, index) => (
            <ScrollReveal key={title} delay={index * 0.1} className="lg:px-6 lg:first:pl-0">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                <Icon className="h-5 w-5" />
              </span>
              <p className="mt-4 font-semibold text-brand-navy">{title}</p>
              <p className="mt-1.5 text-sm text-brand-navy/60">{description}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
