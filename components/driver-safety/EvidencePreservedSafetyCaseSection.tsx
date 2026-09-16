"use client";

import Image from "next/image";

const timelineSteps = [
  {
    step: "1",
    title: "Trip & context captured",
    description:
      "Trip, party, vehicle and last-known-location context at the time of the signal.",
  },
  {
    step: "2",
    title: "Evidence stored",
    description:
      "Location, communications and decision snapshots, protected under legal hold where it applies.",
  },
  {
    step: "3",
    title: "Decision recorded",
    description:
      "Outcome, policy version and any human override are kept as part of the record.",
  },
  {
    step: "4",
    title: "Appeal linked",
    description:
      "An eligible appeal connects back to the original decision and its evidence.",
  },
];

export default function EvidencePreservedSafetyCaseSection() {
  return (
    <section className="relative w-full bg-white py-20 sm:py-24">
      <div className="mx-auto flex w-full max-w-[1360px] flex-col items-center justify-between gap-12 px-6 sm:px-10 lg:flex-row lg:px-16">
        {/* Left Content with Timeline */}
        <div className="flex flex-1 flex-col items-start gap-6 max-w-[640px]">
          <div className="flex flex-col items-start gap-2.5">
            <span className="font-sans text-xs font-semibold uppercase tracking-wider text-blue-600">
              Evidence &amp; Safety Case
            </span>
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              Evidence is preserved, not rewritten
            </h2>
            <p className="font-sans text-base leading-relaxed text-gray-600">
              A Safety Case owns the incident, its evidence, escalation, disposition and appeal linkage. Corrections add new evidence — they never quietly rewrite what happened.
            </p>
          </div>

          {/* Vertical Timeline */}
          <div className="relative mt-4 flex flex-col space-y-8 pl-8">
            {/* Continuous Vertical Line */}
            <div className="absolute bottom-4 left-[13px] top-3 w-0.5 bg-stone-200" />

            {timelineSteps.map((item, index) => (
              <div key={index} className="relative flex items-start gap-4">
                {/* Numbered Circle Indicator */}
                <div className="absolute -left-8 flex size-4 items-center justify-center rounded-xl bg-blue-600 text-white ring-4 ring-white shadow-sm">
                  <span className="font-['Space_Grotesk'] text-xs font-bold">
                    {item.step}
                  </span>
                </div>

                {/* Step Content */}
                <div className="space-y-1">
                  <h3 className="font-['Space_Grotesk'] text-base font-bold text-zinc-900">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-gray-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="relative h-[380px] w-full max-w-[520px] flex-shrink-0 overflow-hidden rounded-[20px] shadow-xl sm:h-[440px]">
          <Image
            src="/images/driver-safety/A support.png"
            alt="Safety specialist assisting a driver"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 520px"
          />
        </div>
      </div>
    </section>
  );
}
