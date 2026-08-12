import Image from "next/image";
import { AlertCircle, Bell, Share2, Shield } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const SAFETY_ITEMS = [
  {
    Icon: Shield,
    title: "Driver identity verification",
    description: "Drivers verify their identity before they're able to accept trips on Zoiko.",
  },
  {
    Icon: Share2,
    title: "Live trip sharing",
    description:
      "Share your live trip status and route with someone you trust, right from the app.",
  },
  {
    Icon: AlertCircle,
    title: "Emergency assistance",
    description: "An in-trip button connects you to emergency help when you need it.",
  },
  {
    Icon: Bell,
    title: "24/7 support access",
    description: "In-app support is available any time, before, during or after a trip.",
  },
];

export function SafetySection() {
  return (
    <section className="bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="font-heading text-xs font-semibold uppercase tracking-widest text-white/50">
            Safety
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Safety, built into the ride</h2>
          <p className="mt-4 max-w-2xl text-white/60">
            Concrete controls, not slogans — every one of these is active on every trip.
          </p>
        </ScrollReveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <ScrollReveal delay={0.1} className="relative h-64 overflow-hidden rounded-2xl lg:h-full">
            <Image src="/images/home/safety.png" alt="" fill className="object-cover" />
          </ScrollReveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {SAFETY_ITEMS.map(({ Icon, title, description }, index) => (
              <ScrollReveal key={title} delay={0.15 + index * 0.08}>
                <div className="h-full rounded-2xl bg-white/5 p-6 transition-colors duration-300 hover:bg-white/10">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue/20 text-brand-blue">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-4 font-semibold text-white">{title}</p>
                  <p className="mt-1.5 text-sm text-white/60">{description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
