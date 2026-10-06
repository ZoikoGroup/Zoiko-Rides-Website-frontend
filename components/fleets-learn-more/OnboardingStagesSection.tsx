import React from "react";

interface Stage {
  number: number;
  title: string;
  description: React.ReactNode;
  badge: string;
  isActive?: boolean;
}

const STAGES: Stage[] = [
  {
    number: 1,
    title: "Explore fit",
    description: "Understand the models, your market and the readiness areas.",
    badge: "No eligibility decision is made",
    isActive: false,
  },
  {
    number: 2,
    title: "Apply or start a conversation",
    description: (
      <>
        Submit an application or contact Partnerships, whichever is open in your
        <br className="hidden sm:inline" /> market.
      </>
    ),
    badge: "Submitting isn’t approval",
    isActive: false,
  },
  {
    number: 3,
    title: "Verification and agreements",
    description: "Checks, supporting documents, agreements and commercial setup.",
    badge: "Details are confirmed with you directly",
    isActive: false,
  },
  {
    number: 4,
    title: "Integration and operating setup",
    description: "API, connector or managed setup, plus driver, vehicle and capacity workflows.",
    badge: "No fixed timeline",
    isActive: false,
  },
  {
    number: 5,
    title: "Readiness review and launch",
    description: (
      <>
        Operational, legal, safety, security, accessibility and financial checks, as they
        <br className="hidden sm:inline" /> apply.
      </>
    ),
    badge: "Launch follows final acceptance",
    isActive: true,
  },
];

export const OnboardingStagesSection = () => {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-12 py-16 md:py-24 bg-[rgba(245,244,241,1)] flex justify-center border-y border-[rgba(228,226,220,1)]">
      <div className="w-full max-w-[1280px] flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-16">
        {/* Left Column: Heading, Subtitle & Photo */}
        <div className="w-full lg:w-[490px] flex flex-col shrink-0">
          <h2 className="text-[#12131C] text-3xl sm:text-4xl lg:text-[40px] font-bold font-['Space_Grotesk'] leading-[1.15] tracking-tight">
            Five stages from first
            <br />
            look to launch
          </h2>
          <p className="mt-4 text-[#4F5262] text-[15px] sm:text-base font-normal font-['Inter'] leading-relaxed">
            Every partner follows the same stages. How long each takes
            <br />
            depends on your market and your setup.
          </p>

          <div className="mt-8 w-full max-w-[420px] h-[260px] sm:h-[295px] rounded-[22px] overflow-hidden shadow-sm bg-white border border-[#E5E7EB]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/fleets-learn-more/Rider getting into a partner vehicle.png"
              alt="Rider getting into a partner vehicle"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Right Column: 5 Vertical Stepper Nodes */}
        <div className="flex-1 w-full flex flex-col relative pt-1">
          {STAGES.map((stage, idx) => {
            const isLast = idx === STAGES.length - 1;
            return (
              <div
                key={stage.number}
                className="relative flex items-start gap-5 sm:gap-6 pb-9 last:pb-0"
              >
                {/* Vertical connecting line */}
                {!isLast && (
                  <div className="absolute left-[17px] sm:left-[19px] top-10 bottom-0 w-[1.5px] bg-[rgba(217,214,206,1)]" />
                )}

                {/* Step Number Circle */}
                <div
                  className={`relative z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold font-['Space_Grotesk'] text-sm sm:text-base shrink-0 ${
                    stage.isActive
                      ? "bg-[#2457FF] text-white shadow-sm"
                      : "bg-[rgba(255,255,255,1)] border border-[rgba(225,222,215,1)] text-[#12131C]"
                  }`}
                >
                  {stage.number}
                </div>

                {/* Step Text & Badge */}
                <div className="flex-1 pt-1 flex flex-col items-start gap-1.5">
                  <h3 className="text-[#12131C] text-base sm:text-lg font-bold font-['Space_Grotesk'] leading-snug">
                    {stage.title}
                  </h3>
                  <p className="text-[#4F5262] text-xs sm:text-sm font-normal font-['Inter'] leading-relaxed">
                    {stage.description}
                  </p>
                  <span className="mt-1.5 inline-flex items-center px-3.5 py-1 rounded-full bg-[rgba(255,255,255,1)] border border-[rgba(225,222,215,1)] text-[#4F5262] text-xs font-normal font-['Inter'] shadow-none">
                    {stage.badge}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
