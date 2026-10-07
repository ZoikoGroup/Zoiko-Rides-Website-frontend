"use client";

import { Lock } from "lucide-react";

const stages = [
  {
    step: "1",
    title: "Requested",
    description: "Your scheduled ride is set up and the details are known.",
  },
  {
    step: "2",
    title: "Capacity pending",
    description: "Available vehicles and drivers are being checked.",
  },
  {
    step: "3",
    title: "Capacity reserved",
    description:
      "Capacity is set aside at the level your service supports.",
  },
  {
    step: "4",
    title: "Supply confirmed",
    description:
      "A fleet or driver pool confirms it can fulfill the ride.",
  },
  {
    step: "5",
    title: "Driver preassigned",
    description:
      "A specific driver and vehicle may be chosen ahead of time, where supported.",
  },
  {
    step: "6",
    title: "Driver confirmed",
    description:
      "The driver confirms within the set window, where this applies.",
    isFinal: true,
  },
];

export default function LifecycleStageFlowSection() {
  return (
    <section className="w-full bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-12 xl:px-20">
      <div className="mx-auto max-w-[1240px]">
        
        {/* Section Heading */}
        <div className="max-w-[640px]">
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
            From request to a confirmed<br className="hidden sm:inline" /> driver
          </h2>
          <p className="mt-3.5 font-['Inter'] text-sm leading-6 text-[#475569] sm:text-base">
            Scheduled rides go through stages as capacity is planned. Not every ride uses every stage. It depends on what’s supported for your service.
          </p>
        </div>

        {/* 6 Step Stepper */}
        <div className="relative mt-12">
          {/* Dashed Connecting Line (Desktop) */}
          <div className="pointer-events-none absolute left-[4%] right-[8%] top-[18px] hidden -z-0 border-t-2 border-dashed border-[#9bb5ff] lg:block" />

          {/* Stepper Columns */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            {stages.map((stage) => (
              <div
                key={stage.step}
                className="relative z-10 flex flex-col items-start pr-2"
              >
                {/* Step Number Circle */}
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full font-['Space_Grotesk'] text-sm font-bold transition-transform ${
                    stage.isFinal
                      ? "bg-[#2457FF] text-white shadow-sm ring-4 ring-blue-50"
                      : "bg-[#EBF1FF] text-[#2457FF]"
                  }`}
                >
                  {stage.step}
                </div>

                {/* Stage Title */}
                <h3 className="mt-4 font-['Space_Grotesk'] text-sm font-bold text-[#0B1528] sm:text-base">
                  {stage.title}
                </h3>

                {/* Stage Description */}
                <p className="mt-1.5 font-['Inter'] text-xs leading-relaxed text-[#475569] sm:text-[13px]">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Informational Status Banner */}
        <div className="mt-12 flex items-center gap-3 rounded-2xl bg-[#EEF3FE] px-5 py-4 sm:mt-14 sm:px-6">
          <Lock className="h-4 w-4 shrink-0 text-[#2457FF]" />
          <p className="font-['Inter'] text-xs leading-relaxed text-[#2457FF] sm:text-sm">
            <span className="font-bold">
              This is an explanation, not your ride’s status.
            </span>{" "}
            <span className="text-[#3B66FF]">
              Your live status is shown only when you sign in to scheduled transport.
            </span>
          </p>
        </div>

      </div>
    </section>
  );
}
