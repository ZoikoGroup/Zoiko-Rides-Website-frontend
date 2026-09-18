"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface RideStep {
  number: number;
  title: string;
  description: string;
}

const rideSteps: RideStep[] = [
  {
    number: 1,
    title: "Before trip",
    description:
      "Identity/eligibility, vehicle capability, market policy and accessibility requirements help establish a lawful, suitable journey context.",
  },
  {
    number: 2,
    title: "During assignment / pickup",
    description:
      "Canonical assignment/trip state and verified driver/vehicle context support the live journey.",
  },
  {
    number: 3,
    title: "During trip",
    description:
      "Rider/driver safety actions are tied to live trip context; safety is priority traffic.",
  },
  {
    number: 4,
    title: "Incident",
    description:
      "A safety signal can create a priority Safety Case with authorized live context.",
  },
  {
    number: 5,
    title: "Escalation",
    description:
      "Market-approved process governs emergency coordination and mandatory escalation.",
  },
  {
    number: 6,
    title: "After incident",
    description:
      "Disposition, welfare follow-up, evidence retention, claims and appeal links may apply.",
  },
];

export default function HowSafetyIsDesignedSection() {
  return (
    <section className="w-full bg-[#f5f4f1] py-16 sm:py-[70px]">
      <ScrollReveal className="mx-auto flex w-full max-w-[1760px] flex-col items-start gap-8 px-6 sm:px-10 lg:px-[140px]">
        <div className="flex w-full max-w-[620px] flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-[13px] font-semibold uppercase tracking-[0.26px] text-[#6b6e76]">
            The system-level model
          </span>
          <h2 className="max-w-[600px] font-['Space_Grotesk'] text-[38px] font-bold leading-[42.56px] tracking-[-0.38px] text-[#12131c] md:text-[40px]">
            How safety is designed into a ride
          </h2>
          <p className="font-['Inter'] text-[17px] leading-[27.2px] text-[#4b4e57]">
            Explained at a principle level — never exposing internal
            operations, thresholds or vendor detail.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rideSteps.map((step) => (
            <div
              key={step.number}
              className="flex flex-col items-start gap-2 rounded-[14px] border border-[#e4e2db] bg-white p-5"
            >
              <div className="flex size-[26px] items-center justify-center rounded-[13px] bg-[#2457ff]">
                <span className="font-['Inter'] text-[11px] font-bold text-white">
                  {step.number}
                </span>
              </div>
              <h3 className="pt-0.5 font-['Inter'] text-sm font-bold text-[#12131c]">
                {step.title}
              </h3>
              <p className="font-['Inter'] text-[12.5px] leading-5 text-[#4b4e57]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
