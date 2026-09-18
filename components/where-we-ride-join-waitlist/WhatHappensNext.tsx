import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STEPS = [
  {
    number: "1",
    title: "You submit",
    description: (
      <>
        Tell us your contact information and area<br />of interest.
      </>
    ),
    side: "right",
  },
  {
    number: "2",
    title: "We confirm",
    description: (
      <>
        You&apos;ll see a confirmation that we<br />received your interest.
      </>
    ),
    side: "left",
  },
  {
    number: "3",
    title: "We keep you posted",
    description: (
      <>
        When relevant availability comes to your<br />area, we&apos;ll reach out based on your<br />preferences.
      </>
    ),
    side: "right",
  },
  {
    number: "4",
    title: "You can manage preferences",
    description: (
      <>
        Update your contact preferences or<br />remove your interest anytime through<br />our privacy center.
      </>
    ),
    side: "left",
  },
];

export function WhatHappensNext() {
  return (
    <section className="w-full bg-white px-6 py-20 lg:px-36">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-16">
        <ScrollReveal className="text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-[64px] text-gray-800 md:text-4xl">
            What happens next
          </h2>
        </ScrollReveal>

        <div className="relative w-full max-w-[800px]">
          <div className="flex flex-col gap-12 md:gap-14">
            {STEPS.map((step, idx) => {
              const isLeft = step.side === "left";
              const isLast = idx === STEPS.length - 1;

              return (
                <ScrollReveal key={step.number} delay={idx * 0.1}>
                  <div className="relative flex items-start md:items-center">
                    {/* Line segment connecting this circle to the next circle only (none for the last circle) */}
                    {!isLast && (
                      <div
                        className="absolute left-5 md:left-1/2 top-5 h-[calc(100%+3rem)] md:h-[calc(100%+3.5rem)] w-[3px] -translate-x-1/2 bg-[#2563EB] z-0"
                        aria-hidden="true"
                      />
                    )}

                    {/* Left content (desktop only for left-side steps) */}
                    <div className="hidden md:flex md:w-1/2 md:pr-10 md:justify-end">
                      {isLeft && (
                        <div className="flex flex-col gap-1.5 text-left w-full max-w-[280px]">
                          <h3 className="font-['Space_Grotesk'] text-base font-bold text-gray-900">
                            {step.title}
                          </h3>
                          <p className="font-['Inter'] text-sm font-normal leading-6 text-gray-500">
                            {step.description}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Step circle */}
                    <div className="z-10 flex size-10 md:size-11 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white font-['Space_Grotesk'] text-base font-bold shadow-sm md:absolute md:left-1/2 md:-translate-x-1/2">
                      {step.number}
                    </div>

                    {/* Right content (mobile for all, desktop for right-side steps) */}
                    <div className="pl-6 md:pl-10 md:w-1/2 flex flex-col justify-start">
                      {/* Mobile content */}
                      <div className="flex md:hidden flex-col gap-1 pt-0.5">
                        <h3 className="font-['Space_Grotesk'] text-base font-bold text-gray-900">
                          {step.title}
                        </h3>
                        <p className="font-['Inter'] text-sm font-normal leading-6 text-gray-500">
                          {step.description}
                        </p>
                      </div>

                      {/* Desktop right content */}
                      {!isLeft && (
                        <div className="hidden md:flex flex-col gap-1.5 text-left w-full max-w-[280px]">
                          <h3 className="font-['Space_Grotesk'] text-base font-bold text-gray-900">
                            {step.title}
                          </h3>
                          <p className="font-['Inter'] text-sm font-normal leading-6 text-gray-500">
                            {step.description}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
