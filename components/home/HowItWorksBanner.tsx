import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ChevronRight } from "lucide-react";

const STEPS = [
  {
    Icon: "/images/home/SVG (2).png",
    title: "Enter trip details",
    description: "Pickup, destination, and when you need your ride.",
  },
  {
    Icon: "/images/home/SVG (3).png",
    title: "See ride options",
    description: "View available ride types, ETA and prices upfront.",
  },
  {
    Icon: "/images/home/SVG (4).png",
    title: "Choose your ride",
    description: "Select the option that fits your needs.",
  },
  {
    Icon: "/images/home/SVG (5).png",
    title: "Request or schedule",
    description: "Request a ride now or schedule for later.",
  },
  {
    Icon: "/images/home/SVG (6).png",
    title: "You're all set",
    description: "Track your ride in real time. We've got you.",
  },
];

function StepCard({ Icon, title, description, index }: (typeof STEPS)[number] & { index: number }) {
  return (
    <div className="flex items-start gap-4 lg:flex-col lg:items-start lg:gap-0">
      <div className="relative shrink-0">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-brand-navy/10 bg-white text-brand-blue">
          <img className="h-6 w-6"  src={Icon}/>
        </div>
        <span className="absolute -left-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-brand-blue text-xs font-bold text-white">
          {index + 1}
        </span>
      </div>
      <div className="lg:mt-4">
        <p className="font-semibold text-brand-navy">{title}</p>
        <p className="mt-1 text-sm text-brand-navy/60">{description}</p>
      </div>
    </div>
  );
}

export function HowItWorksBanner() {
  return (
    <section className="relative bg-white pb-24 pt-16 lg:pb-32 lg:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="font-heading text-xs font-semibold uppercase tracking-widest text-brand-blue">
            How it works
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-8 flex flex-col gap-8 lg:hidden">
          {STEPS.map((step, index) => (
            <StepCard key={step.title} {...step} index={index} />
          ))}
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-8 hidden items-start lg:flex">
          {STEPS.map((step, index) => (
            <div key={step.title} className="flex flex-1 items-start">
              <div className="flex-1">
                <StepCard {...step} index={index} />
              </div>
              {index < STEPS.length - 1 && (
                <div className="flex h-14 w-8 shrink-0 items-center justify-center">
                  <ChevronRight className="h-5 w-5 text-brand-blue" />
                </div>
              )}
            </div>
          ))}
        </ScrollReveal>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-10 w-full overflow-hidden lg:h-24">
        <Image
          src="/images/home/how-it-works-divider.png"
          alt=""
          fill
          className="object-cover"
        />
      </div>
    </section>
  );
}
