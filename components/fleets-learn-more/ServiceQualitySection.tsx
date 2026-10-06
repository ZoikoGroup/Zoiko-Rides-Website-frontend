import React from "react";

interface QualityItem {
  title: string;
  description: React.ReactNode;
  iconSrc: string;
}

const QUALITIES: QualityItem[] = [
  {
    title: "Reliability",
    description: (
      <>
        Acceptance, no-shows, cancellations,
        <br className="hidden sm:inline" /> punctuality and reassignment.
      </>
    ),
    iconSrc: "/fleets-learn-more/extracted8/SVG-5.svg",
  },
  {
    title: "Safety",
    description: (
      <>
        Reported incidents, verification exceptions and
        <br className="hidden sm:inline" /> how serious cases are resolved.
      </>
    ),
    iconSrc: "/fleets-learn-more/extracted8/SVG-4.svg",
  },
  {
    title: "Accessibility",
    description: (
      <>
        Whether listed capabilities are accurate and
        <br className="hidden sm:inline" /> accessible trips are completed.
      </>
    ),
    iconSrc: "/fleets-learn-more/extracted8/SVG-3.svg",
  },
  {
    title: "Vehicle quality",
    description: (
      <>
        Inspection status, condition audits and rider
        <br className="hidden sm:inline" /> feedback.
      </>
    ),
    iconSrc: "/fleets-learn-more/extracted8/SVG-2.svg",
  },
  {
    title: "Integration health",
    description: (
      <>
        Data freshness, event accuracy and system
        <br className="hidden sm:inline" /> availability.
      </>
    ),
    iconSrc: "/fleets-learn-more/extracted8/SVG-1.svg",
  },
  {
    title: "Support and response",
    description: (
      <>
        How quickly you respond and how you
        <br className="hidden sm:inline" /> cooperate when an incident happens.
      </>
    ),
    iconSrc: "/fleets-learn-more/extracted8/SVG.svg",
  },
];

export const ServiceQualitySection = () => {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-12 py-16 md:py-24 bg-[rgba(18,19,28,1)] text-white flex justify-center">
      <div className="w-full max-w-[1280px] flex flex-col gap-10 sm:gap-12">
        {/* Section Header */}
        <div>
          <h2 className="text-white text-3xl sm:text-4xl lg:text-[40px] font-bold font-['Space_Grotesk'] leading-[1.15] tracking-tight">
            Service quality is part of how
            <br />
            you operate
          </h2>
          <p className="mt-4 text-[rgba(185,187,198,1)] text-sm sm:text-base font-normal font-['Inter'] leading-relaxed max-w-[660px]">
            These are the areas we look at. Exact thresholds and what follows from them
            <br className="hidden sm:inline" /> are set in your agreement and local policy.
          </p>
        </div>

        {/* 6 Grid Cells Unified in single container */}
        <div className="w-full rounded-[22px] sm:rounded-[26px] border border-white/10 overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-transparent">
          {QUALITIES.map((item, idx) => {
            // Calculate grid border dividers
            // 3-columns on lg: items 0,1 have right border; items 0,1,2 have bottom border
            const isTopRow = idx < 3;
            const isNotRightmostLg = idx % 3 !== 2;
            const isNotRightmostMd = idx % 2 === 0;
            const isNotBottomMd = idx < 4;

            return (
              <div
                key={idx}
                className={`p-7 sm:p-9 lg:p-10 flex flex-col justify-start transition-colors hover:bg-white/[0.02] ${
                  isTopRow ? "lg:border-b lg:border-white/10" : ""
                } ${
                  isNotRightmostLg ? "lg:border-r lg:border-white/10" : ""
                } ${
                  isNotBottomMd ? "md:max-lg:border-b md:max-lg:border-white/10" : ""
                } ${
                  isNotRightmostMd ? "md:max-lg:border-r md:max-lg:border-white/10" : ""
                } ${
                  idx < 5 ? "max-md:border-b max-md:border-white/10" : ""
                }`}
              >
                <div className="w-6 h-6 mb-6 shrink-0 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.iconSrc}
                    alt={item.title}
                    className="w-6 h-6 object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-white text-lg sm:text-[19px] font-bold font-['Space_Grotesk'] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[rgba(185,187,198,1)] text-xs sm:text-sm font-normal font-['Inter'] leading-relaxed mt-2.5">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
