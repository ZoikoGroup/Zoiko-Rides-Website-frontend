import Image from "next/image";
import { Shield, Accessibility, Headphones, MapPin, CircleCheck } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FEATURES = [
  {
    Icon: CircleCheck,
    title: "Verified Drivers",
    description: "Background screening and continuous monitoring",
  },
  {
    Icon: CircleCheck,
    title: "Accessibility First",
    description: "Vehicles and experiences designed for all",
  },
  {
    Icon: CircleCheck,
    title: "24/7 Support",
    description: "Always available when you need help",
  },
  {
    Icon: CircleCheck,
    title: "Real-Time Tracking",
    description: "Know exactly where your ride is going",
  },
];

export function SafetyBuiltInSection() {
  return (
    <section className="bg-white text-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        {/* Heading + description — full width, no image */}
        <ScrollReveal>
          <h2 className="text-3xl font-bold sm:text-4xl">Safety, built in</h2>
          <p className="mt-6 max-w-2xl text-white/60 text-xl leading-8">
            Every Zoiko Rides journey includes verified driver screening,
            real-time trip tracking, emergency support, and 24/7 community
            guidelines enforcement.
          </p>
        </ScrollReveal>

        {/* 2×2 feature card grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {FEATURES.map(({ Icon, title, description }, index) => (
            <ScrollReveal key={title} delay={0.1 + index * 0.08}>
              <div className="rounded-xl border border-white/20 bg-white/10 p-8 backdrop-blur-sm transition-colors duration-300 hover:bg-white/15">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                  <Icon className="h-4 w-4" />
                </span>
                <p className="mt-4 text-lg font-semibold text-white">{title}</p>
                <p className="mt-2 text-sm text-white/60">{description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
