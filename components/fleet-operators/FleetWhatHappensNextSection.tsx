"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const ROADMAP_STEPS = [
  {
    step: 1,
    title: "Enquire",
    description: "Share your operating model and integration interest.",
  },
  {
    step: 2,
    title: "Review",
    description: "Qualification and market eligibility assessment.",
  },
  {
    step: 3,
    title: "Prepare",
    description: "Gather evidence and review contract terms.",
  },
  {
    step: 4,
    title: "Integrate",
    description: "Deploy connection and certification.",
  },
  {
    step: 5,
    title: "Activate",
    description: "Market approval and production enablement.",
  },
];

export function FleetWhatHappensNextSection() {
  return (
    <section className="bg-white py-16 sm:py-20 overflow-hidden border-t border-[#F1F5F9]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-center gap-8">
          {/* Header */}
          <ScrollReveal className="text-center max-w-[700px]">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] leading-tight">
              What happens next
            </h2>
            <p className="mt-4 text-base sm:text-lg font-normal text-[#64748B] font-sans leading-relaxed">
              Here&apos;s the roadmap from enquiry to approved enablement:
            </p>
          </ScrollReveal>

          {/* Roadmap Steps Container */}
          <ScrollReveal delay={0.1} className="w-full">
            <div className="w-full bg-white rounded-3xl p-6 sm:p-10 outline outline-1 outline-offset-[-1px] outline-[#E2E8F0] shadow-sm flex flex-col">
              {ROADMAP_STEPS.map((item, index) => {
                const isLast = index === ROADMAP_STEPS.length - 1;
                return (
                  <div
                    key={item.step}
                    className={`py-5 flex items-center gap-6 sm:gap-8 ${
                      !isLast ? "border-b border-[#F1F5F9]" : ""
                    }`}
                  >
                    {/* Circle Badge */}
                    <div className="h-10 w-10 shrink-0 bg-[#245DFF] text-white rounded-full flex items-center justify-center text-base font-bold font-heading shadow-sm">
                      {item.step}
                    </div>

                    {/* Step Title & Subtitle */}
                    <div className="flex flex-col gap-0.5">
                      <h3 className="text-base sm:text-lg font-bold font-heading text-[#0F172A]">
                        {item.title}
                      </h3>
                      <p className="text-sm font-normal text-[#64748B] font-sans">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Important Callout */}
          <ScrollReveal delay={0.2} className="w-full">
            <div className="w-full bg-[#F8FAFC] rounded-2xl p-6 sm:p-8 border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <p className="text-sm sm:text-base font-normal text-[#64748B] font-sans leading-relaxed">
                <strong className="font-bold text-[#0F172A]">Important:</strong> Each step depends
                on market policy, contract readiness and integration compliance. Approval and
                enablement remain conditional and subject to onboarding review.
              </p>
              <Link
                href="/fleet-enquiries"
                className="shrink-0 h-11 px-6 py-2.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-xl text-sm font-bold font-heading inline-flex items-center justify-center gap-2 transition-all duration-200 shadow-sm"
              >
                <span>Start Step 1: Enquire</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
