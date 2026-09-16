import Image from "next/image";
import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const BULLETS = [
  "Source-backed availability",
  "WCAG 2.2 AA accessible",
  "Real-time coverage data",
  "Transparent status updates",
];

export function WhatDoesLaunchMeanSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left */}
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-brand-navy sm:text-4xl">
              What does launch mean?
            </h2>
            <p className="mt-6 text-brand-navy/60 leading-7">
              Launch market status means Zoiko Rides has entered an
              approval-gated state where service is no longer a pilot or limited
              beta, but genuinely available to requesting riders across approved
              operating zones.
            </p>
            <p className="mt-4 text-brand-navy/60 leading-7">
              This market has met all regulatory, operational, safety, and
              commercial approval gates. Service availability can vary by
              operating zone, time of day, product type, and supply dynamics
              just like any established mobility service.
            </p>
            <ul className="mt-8 space-y-3">
              {BULLETS.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className="text-brand-navy/70">{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Right — image with floating card */}
          <ScrollReveal delay={0.15} className="relative">
            <div className="relative h-96 w-full overflow-hidden rounded-2xl ">
              <Image
                src="/images/where-we-ride-launch-market/Diverse riders in city.png"
                alt="Diverse riders in city"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating coverage preview card */}
            <div className="absolute bottom-[2rem] right-[2rem] max-w-[14rem] rounded-xl bg-white p-4 ">
              <p className="text-xs text-brand-navy/50">Coverage Preview</p>
              <p className="mt-1 text-sm font-medium text-brand-navy">
                See all operating zones
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
