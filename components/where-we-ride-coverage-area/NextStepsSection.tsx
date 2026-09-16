"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const nextSteps = [
  {
    emoji: "🚗",
    title: "Request a Ride",
    description: "Book a Zoiko Rides pickup in your coverage area.",
    href: "/get-a-ride",
  },
  {
    emoji: "🚙",
    title: "Become a Driver",
    description: "Join our driver network and start earning.",
    href: "/start-driving",
  },
  {
    emoji: "📍",
    title: "Join Waitlist",
    description: "Be first to know when we launch in your area.",
    href: "#",
  },
  {
    emoji: "✈️",
    title: "Airport Service",
    description: "View special airport pickup and dropoff rules.",
    href: "/airports-served",
  },
];

export default function NextStepsSection() {
  return (
    <section className="w-full bg-white py-14 lg:hidden">
      <ScrollReveal className="mx-auto flex w-full flex-col items-start gap-8 px-6">
        <div className="flex flex-col items-start gap-2">
          <h2 className="font-['Space_Grotesk'] text-[32px] font-bold leading-[51.2px] text-[#1a1d29]">
            Choose your next step
          </h2>
          <p className="font-['Inter'] text-base leading-[25.6px] text-[#666]">
            What would you like to do?
          </p>
        </div>

        <div className="flex w-full flex-col gap-6">
          {nextSteps.map((step) => (
            <Link
              key={step.title}
              href={step.href}
              className="flex w-full flex-col gap-3 rounded-xl border-2 border-[#d1d3d8] bg-white p-6 transition-colors hover:border-[#4a5fd9]"
            >
              <span className="font-['Space_Grotesk'] text-base font-bold leading-[25.6px] text-[#1a1d29]">
                {step.emoji} {step.title}
              </span>
              <span className="font-['Inter'] text-[13px] leading-[20.8px] text-[#666]">
                {step.description}
              </span>
            </Link>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
