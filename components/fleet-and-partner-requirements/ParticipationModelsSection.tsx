"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const models = [
  {
    title: "Zoiko-Managed",
    description:
      "Zoiko handles operations, driver management, vehicle verification and settlement. You manage the relationship and marketing.",
    icon: "/images/fleet-and-partner-requirements/Rectangle 14.png",
  },
  {
    title: "API Integrated",
    description:
      "You run operations on your systems, integrated with Zoiko Rides through our API. You handle driver and vehicle management directly.",
    icon: "/images/fleet-and-partner-requirements/Rectangle 15.png",
  },
  {
    title: "Connector Partner",
    description:
      "Integration through an approved connector platform that bridges your systems and Zoiko's services. Connector manages data sync and mapping.",
    icon: "/images/fleet-and-partner-requirements/Rectangle 16.png",
  },
];

export default function ParticipationModelsSection() {
  return (
    <section id="models" className="w-full bg-[#F8FAFC] py-16 sm:py-20 md:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-12 px-6 sm:px-10 lg:px-16">
        {/* Header - Centered */}
        <div className="mx-auto flex max-w-[700px] flex-col items-center gap-4 text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-[#0A1128] sm:text-4xl md:text-[42px]">
            Participation models
          </h2>
          <p className="font-sans text-base leading-relaxed text-slate-600 sm:text-lg">
            Different operators have different integration paths. Your model determines which requirements apply and what support you receive.
          </p>
        </div>

        {/* 3 Model Cards */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
          {models.map((model, index) => (
            <div
              key={index}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex flex-col gap-5">
                <div className="relative h-12 w-12 shrink-0">
                  <Image
                    src={model.icon}
                    alt={model.title}
                    fill
                    className="object-contain"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-['Space_Grotesk'] text-lg font-bold text-blue-600 sm:text-xl">
                    {model.title}
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-slate-600 sm:text-base">
                    {model.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Assessment Required Banner */}
        <div className="rounded-xl border-l-4 border-amber-500 bg-[#FFF9E6] p-6 shadow-xs sm:p-7">
          <h4 className="font-['Space_Grotesk'] text-base font-bold text-amber-900 sm:text-lg">
            ⚠️ Assessment Required
          </h4>
          <p className="mt-2 font-sans text-sm leading-relaxed text-[#0A1128] sm:text-base">
            Your participation model is determined during the evaluation process. Requirements and commercial terms vary by model and your operational scope.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
