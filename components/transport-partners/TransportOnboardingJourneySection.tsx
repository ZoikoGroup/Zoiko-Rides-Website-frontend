"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const JOURNEY_STEPS = [
  {
    step: "1",
    title: "Profile",
    description: "Tell us your operating model.",
  },
  {
    step: "2",
    title: "Evidence",
    description: "Submit required documentation.",
  },
  {
    step: "3",
    title: "Agreement",
    description: "Review terms and contracts.",
  },
  {
    step: "4",
    title: "Integration",
    description: "Deploy your connection.",
  },
];

export function TransportOnboardingJourneySection() {
  return (
    <section className="bg-[#FAFAFA] py-16 sm:py-20 overflow-hidden border-t border-[#F1F5F9]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-center gap-12">
          {/* Header */}
          <ScrollReveal className="text-center max-w-[700px]">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] leading-tight">
              Your onboarding journey
            </h2>
            <p className="mt-4 text-base font-normal text-[#64748B] font-sans leading-relaxed">
              Simple, transparent, and source-governed.
            </p>
          </ScrollReveal>

          {/* Stepper Roadmap Container */}
          <div className="relative w-full max-w-[1000px]">
            {/* Horizontal Track Line for desktop */}
            <div className="hidden md:block absolute top-4 left-[12%] right-[12%] h-[2px] bg-slate-900 z-0" />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
              {JOURNEY_STEPS.map((item, index) => (
                <ScrollReveal
                  key={item.step}
                  delay={index * 0.1}
                  className="flex flex-col items-center text-center gap-4"
                >
                  {/* Step Number Circle/Box */}
                  <div className="h-8 w-8 bg-white border border-black shadow-sm flex items-center justify-center text-2xl font-bold font-heading text-[#0F172A]">
                    {item.step}
                  </div>

                  {/* Title & Description */}
                  <div className="flex flex-col items-center gap-1">
                    <h3 className="text-xl font-bold font-heading text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="text-xs mt-4 sm:text-sm font-normal text-slate-900 font-sans">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Action Button */}
          <ScrollReveal delay={0.25}>
            <Link
              href="/fleet-enquiries"
              className="h-12 px-8 py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-2xl text-base font-bold font-heading inline-flex items-center justify-center gap-2 transition-all duration-200 shadow-sm"
            >
              <span>Start onboarding enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
