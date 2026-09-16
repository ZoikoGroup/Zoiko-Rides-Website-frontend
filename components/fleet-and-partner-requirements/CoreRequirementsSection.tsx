"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const requirementCategories = [
  {
    title: "Operator qualification",
    items: [
      "Valid business registration",
      "Good standing in your jurisdiction",
      "Identity verification completed",
      "Background/compliance screening",
      "KYB documentation",
    ],
  },
  {
    title: "Vehicle requirements",
    items: [
      "Vehicles meet model/age standards",
      "Valid registration and title",
      "Current insurance coverage",
      "Inspection and safety certification",
      "Fuel efficiency / emission standards",
    ],
  },
  {
    title: "Driver requirements",
    items: [
      "Valid driver's licence",
      "Minimum age (varies by market)",
      "Driving history verification",
      "Background check clearance",
      "Safety training completion",
    ],
  },
  {
    title: "Insurance & compliance",
    items: [
      "Ride-hail specific insurance",
      "Minimum coverage amounts",
      "License and permit compliance",
      "Tax registration and reporting",
      "Data protection compliance",
    ],
  },
  {
    title: "Technical & integration",
    items: [
      "API integration (if applicable)",
      "Sandbox testing and certification",
      "Compliance with data standards",
      "Security audit completion",
      "Ongoing support readiness",
    ],
  },
  {
    title: "Commercial & contractual",
    items: [
      "Service agreement execution",
      "Commercial terms acceptance",
      "Settlement account setup",
      "Tax documentation",
      "Ongoing reporting compliance",
    ],
  },
];

export default function CoreRequirementsSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 md:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-12 px-6 sm:px-10 lg:px-16">
        {/* Header - Centered */}
        <div className="mx-auto flex max-w-[850px] flex-col items-center gap-4 text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-[#0A1128] sm:text-4xl md:text-[42px]">
            Core requirements
          </h2>
          <p className="font-sans text-base leading-relaxed text-slate-600 sm:text-lg">
            Becoming a Zoiko Rides partner involves meeting requirements across multiple areas. All categories matter for approval and ongoing operations.
          </p>
        </div>

        {/* 6 Requirements Cards Grid */}
        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {requirementCategories.map((category, index) => (
            <div
              key={index}
              className="flex flex-col justify-start rounded-2xl border border-blue-600/30 border-l-8 border-l-blue-600 bg-blue-600/[0.04] p-8 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="font-['Space_Grotesk'] text-xl font-bold text-blue-600">
                {category.title}
              </h3>

              <ul className="mt-5 flex flex-col gap-3">
                {category.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-0.5 font-sans text-base font-bold text-emerald-600">
                      ✓
                    </span>
                    <span className="font-sans text-sm font-normal leading-relaxed text-[#1E293B] sm:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
