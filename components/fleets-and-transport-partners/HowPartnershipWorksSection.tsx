"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STEPS = [
  {
    step: 1,
    title: "Select Market",
    description: (
      <>
        Confirm partnership
        <br />
        availability
      </>
    ),
  },
  {
    step: 2,
    title: "Describe Organization",
    description: (
      <>
        Share company and
        <br />
        operating details
      </>
    ),
  },
  {
    step: 3,
    title: (
      <>
        Regulatory &amp;
        <br />
        Commercial Review
      </>
    ),
    description: (
      <>
        Assessment of
        <br />
        qualifications
      </>
    ),
  },
  {
    step: 4,
    title: "Choose Technical Path",
    description: (
      <>
        Select integration or
        <br />
        managed tools
      </>
    ),
  },
  {
    step: 5,
    title: (
      <>
        Prepare Drivers &amp;
        <br />
        Vehicles
      </>
    ),
    description: (
      <>
        Onboard and certify
        <br />
        participants
      </>
    ),
  },
  {
    step: 6,
    title: "Test & Certification",
    description: (
      <>
        Integration testing and
        <br />
        sign-off
      </>
    ),
  },
  {
    step: 7,
    title: "Activate & Operate",
    description: (
      <>
        Go live and manage
        <br />
        operations
      </>
    ),
  },
];

export function HowPartnershipWorksSection() {
  return (
    <section className="bg-zinc-50/50 px-4 py-20 sm:px-6 lg:px-8 xl:px-36">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col items-center justify-center gap-10">
        {/* Title */}
        <ScrollReveal className="w-full text-center">
          <h2 className="text-3xl font-bold leading-10 text-zinc-900 sm:text-4xl font-sans">
            How partnership works
          </h2>
        </ScrollReveal>

        {/* Desktop Process Stepper */}
        <div className="relative hidden w-full pb-6 lg:block">
          {/* Continuous Solid Blue Connector Line passing through circle centers */}
          <div
            className="absolute z-0 h-0.5 bg-[#245DFF]"
            style={{
              left: "calc(100% / 12)",
              right: "calc(100% / 12)",
              top: "27px",
              height: "2px",
              backgroundColor: "#245DFF",
            }}
          />

          {/* 7 Steps Grid */}
          <div className="relative z-10 flex justify-center gap-6">
            {STEPS.map((s, idx) => (
              <ScrollReveal
                key={s.step}
                delay={idx * 0.05}
                className="flex flex-col items-center text-center px-1"
              >
                {/* Stepper Circle with outer blue ring + white ring */}
                <div
                  className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#245DFF] ring-4 ring-white shadow-[0px_0px_0px_2px_#245DFF]"
                  style={{ backgroundColor: "#245DFF" }}
                >
                  <span className="text-lg font-bold leading-7 text-white font-sans">
                    {s.step}
                  </span>
                </div>

                {/* Step Title */}
                <div className="mt-3 flex min-h-[40px] items-start justify-center">
                  <h3 className="text-center text-sm font-semibold leading-5 text-zinc-900 font-sans">
                    {s.title}
                  </h3>
                </div>

                {/* Step Subtitle */}
                <div className="mt-1 flex items-start justify-center">
                  <p className="text-center text-xs font-normal leading-4 text-zinc-500 font-sans">
                    {s.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet Process Stepper */}
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
          {STEPS.map((s, idx) => (
            <ScrollReveal key={s.step} delay={idx * 0.05}>
              <div className="flex items-start gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#245DFF] text-base font-bold text-white ring-4 ring-white shadow-[0px_0px_0px_2px_#245DFF]"
                  style={{ backgroundColor: "#245DFF" }}
                >
                  {s.step}
                </div>
                <div>
                  <h3 className="text-sm font-semibold leading-5 text-zinc-900 font-sans">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-xs leading-4 text-zinc-500 font-sans">
                    {s.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom Disclaimer Banner */}
        <ScrollReveal delay={0.2} className="flex w-full justify-center">
          <div className="w-full max-w-[978px] rounded-xl border border-[#B9D7FE] bg-[#F0F7FF] p-4 text-center">
            <p className="text-center text-xs font-normal leading-5 text-[#245DFF] font-sans sm:text-[13px]">
              Starting onboarding does not approve or activate a fleet. Partnership is activated
              only after all qualification checks are completed and approved.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
