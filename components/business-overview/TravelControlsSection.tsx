"use client";

import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const ROLES = ["Employee", "Traveler", "Administrator", "Delegate"];

const POLICY_EXPRESSIONS = [
  "Who may book, and for whom",
  "Which ride products are eligible",
  "Timing and area constraints",
  "Who is responsible for the cost",
];

export function TravelControlsSection() {
  return (
    <section id="travel-controls" className="py-20 bg-white border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Header */}
          <div className="mb-12">
            <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase">
              POLICIES &amp; ROLES
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-10">
              Organization travel controls
            </h2>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14">
            {/* Left: Roles conceptually */}
            <div className="flex flex-col justify-start items-start gap-3">
              <h3 className="text-lg font-bold text-[#0B1528] font-heading leading-6">
                Roles, conceptually
              </h3>
              <p className="text-sm font-normal text-[#64748B] font-sans leading-5">
                One person can hold different roles across your organization — booking on their own
                behalf, for others, or administering the account.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-2.5">
                {ROLES.map((role) => (
                  <div
                    key={role}
                    className="px-4 py-2 bg-[#F7F8F9] rounded-[999px] outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] text-xs font-semibold text-[#0B1528] font-heading"
                  >
                    {role}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: What policies can express */}
            <div className="flex flex-col justify-start items-start gap-3">
              <h3 className="text-lg font-bold text-[#0B1528] font-heading leading-6">
                What policies can express
              </h3>

              <div className="flex flex-col justify-start items-start gap-3 w-full">
                {POLICY_EXPRESSIONS.map((policy) => (
                  <div key={policy} className="flex items-center gap-2.5">
                    <div className="size-4 rounded-full bg-blue-50 flex items-center justify-center text-[#245DFF] shrink-0">
                      <Check className="w-3 h-3 text-[#245DFF]" />
                    </div>
                    <span className="text-sm font-normal text-[#64748B] font-sans leading-5">
                      {policy}
                    </span>
                  </div>
                ))}
              </div>

              <p className="pt-2 text-xs font-normal text-[#94A3B8] font-sans leading-5">
                Exact rules available to your organization depend on your implemented product and
                agreement.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
