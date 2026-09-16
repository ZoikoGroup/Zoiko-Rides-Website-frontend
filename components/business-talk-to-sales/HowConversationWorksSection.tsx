import { ScrollReveal } from "@/components/shared/ScrollReveal";
"use client";

const processSteps = [
  {
    step: "1",
    title: "Share context",
    description: "You tell us the basics — nothing more than needed.",
  },
  {
    step: "2",
    title: "Confirm fit",
    description: "We check whether Zoiko for Business fits your need.",
  },
  {
    step: "3",
    title: "Discovery",
    description: "A real conversation about your organization's specifics.",
  },
  {
    step: "4",
    title: "Next step",
    description: "Whatever's appropriate — confirmed from approved sources only.",
  },
];

const assurances = [
  {
    label: "Minimum-data intake",
    icon: (
      <svg className="h-4 w-4 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
  {
    label: "No traveler or trip details required",
    icon: (
      <svg className="h-4 w-4 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
  },
  {
    label: "Progressive qualification, never a wall",
    icon: (
      <svg className="h-4 w-4 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    label: "Source-governed follow-up",
    icon: (
      <svg className="h-4 w-4 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="15" x2="12.01" y2="15" />
      </svg>
    ),
  },
];

export default function HowConversationWorksSection() {
  return (
    <ScrollReveal>
<section className="w-full bg-[#F8FAFC] py-16 sm:py-20 md:py-24">
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[800px] flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-slate-500">
            WHAT HAPPENS NEXT
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-gray-900 sm:text-4xl md:text-[40px]">
            How the conversation works
          </h2>
        </div>

        {/* 4 Process Cards */}
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <div
              key={index}
              className="flex flex-col justify-start rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 font-['Space_Grotesk'] text-xs font-bold text-white shadow-xs">
                {step.step}
              </div>

              <h3 className="mt-4 font-['Space_Grotesk'] text-sm font-bold text-gray-900 sm:text-base">
                {step.title}
              </h3>

              <p className="mt-1.5 font-sans text-xs leading-relaxed text-slate-500">
                {step.description}
              </p>
            </div>
          )
  </ScrollReveal>
  );
}
        </div>

        {/* 4 Assurances Footer Row */}
        <div className="grid w-full grid-cols-1 gap-4 border-t border-slate-200/80 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {assurances.map((item, index) => (
            <div key={index} className="flex items-center gap-2.5">
              {item.icon}
              <span className="font-sans text-xs font-medium text-slate-600">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
