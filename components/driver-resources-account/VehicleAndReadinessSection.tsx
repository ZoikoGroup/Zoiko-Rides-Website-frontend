"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface ReadinessCard {
  title: string;
  description: string;
}

const readinessCards: ReadinessCard[] = [
  {
    title: "Driver-side readiness",
    description:
      "Your identity, verification, licence, training and restrictions all affect whether you are eligible.",
  },
  {
    title: "Vehicle-side readiness",
    description:
      "Vehicle registration, inspection, insurance evidence and market capabilities independently determine vehicle eligibility.",
  },
  {
    title: "Overall readiness",
    description:
      "You are ready to drive only when both you and your vehicle are eligible. If either has issues, you cannot go online.",
  },
];

export default function VehicleAndReadinessSection() {
  return (
    <section id="vehicle-and-readiness" className="w-full bg-white py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-12 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-[#0A1128] sm:text-4xl md:text-[40px]">
            Vehicle and readiness relationship
          </h2>
          <p className="max-w-[800px] font-sans text-base font-normal text-slate-600 sm:text-lg">
            Vehicle eligibility is completely separate from your driver profile. They work together to determine whether you are ready.
          </p>
        </div>

        {/* 3 Column Cards */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
          {readinessCards.map((card, idx) => (
            <div
              key={idx}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="font-['Space_Grotesk'] text-xl font-bold text-[#0A1128]">
                {card.title}
              </h3>
              <p className="mt-4 font-sans text-base font-normal leading-7 text-slate-600">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Fleet-managed Drivers Banner */}
        <div className="w-full rounded-xl border-l-4 border-blue-600 bg-[#EDF6FF] p-6 sm:p-8">
          <p className="font-sans text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
            <span className="font-bold text-[#0A1128]">Fleet-managed drivers:</span>{" "}
            For drivers using fleet vehicles, vehicle ownership and administration may differ. The same separation principle applies your personal driver readiness and the vehicle&apos;s eligibility are assessed independently.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
