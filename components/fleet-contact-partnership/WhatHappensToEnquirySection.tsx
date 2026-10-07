"use client";

interface StepItem {
  number: number;
  title: string;
  description: string;
}

const STEPS: StepItem[] = [
  {
    number: 1,
    title: "We receive it",
    description:
      "You get a reference straight away. One enquiry is created, even if it fits several teams.",
  },
  {
    number: 2,
    title: "We route it",
    description:
      "It goes to the partnership team that matches your topic and market.",
  },
  {
    number: 3,
    title: "A team follows up",
    description:
      "Someone gets back to you through your preferred channel. We don’t promise a set response time.",
  },
];

export default function WhatHappensToEnquirySection() {
  return (
    <section className="w-full bg-white px-5 py-16 sm:px-8 md:px-12 lg:px-20 lg:py-20 xl:px-36">
      <div className="mx-auto max-w-[1240px]">
        {/* Header */}
        <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
          What happens to your enquiry
        </h2>

        {/* 3 Step Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="flex min-h-[170px] flex-col justify-start gap-4 rounded-2xl bg-[#F8FAFC] p-7 transition-shadow duration-200 hover:shadow-sm sm:flex-row sm:items-start"
            >
              {/* Number Badge */}
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#2563EB] font-['Space_Grotesk'] text-base font-semibold text-white shadow-xs">
                {step.number}
              </div>

              {/* Text */}
              <div className="flex flex-col">
                <h3 className="font-['Space_Grotesk'] text-lg font-semibold leading-snug text-[#0B1528]">
                  {step.title}
                </h3>
                <p className="mt-2 font-['Inter'] text-sm leading-6 text-[#475569]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
