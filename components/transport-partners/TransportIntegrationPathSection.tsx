"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const INTEGRATION_PATHS = [
  {
    image:"/images/fleet-transport/Rectangle 4.png",
    title: "API Federated",
    description:
      "Direct system integration. Real-time data, webhooks, and canonical contracts.",
  },
  {
    image:"/images/fleet-transport/Rectangle 4 (1).png",
    title: "Connector Federated",
    description:
      "Use approved dispatch adapters. Normalize your platform into Zoiko's mobility contract.",
  },
  {
    image:"/images/fleet-transport/Rectangle 4 (2).png",
    title: "Zoiko Managed",
    description:
      "End-to-end operations. Driver app, dispatch, and quality built-in.",
  },
];

export function TransportIntegrationPathSection() {
  return (
    <section className="bg-white py-16 sm:py-20 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-center gap-8">
          {/* Header */}
          <ScrollReveal className="text-center max-w-[700px]">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] leading-tight">
              Choose your integration path
            </h2>
            <p className="mt-4 text-base font-normal text-[#64748B] font-sans leading-relaxed">
              Three participation models. Source-governed. Market-aware.
            </p>
          </ScrollReveal>

          {/* 3 Integration Model Cards */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-2">
            {INTEGRATION_PATHS.map((item, index) => (
              <ScrollReveal
                key={item.title}
                delay={index * 0.1}
                className="h-full"
              >
                <div className="h-full bg-white rounded-[20px] p-8 outline outline-2 outline-offset-[-2px] outline-[#E2E8F0] hover:outline-[#CBD5E1] transition-all duration-200 shadow-sm flex flex-col items-center text-center justify-start gap-4">
                  <img src={item.image}></img>
                  <h3 className="text-xl font-bold font-heading text-[#0F172A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-normal text-[#64748B] font-sans leading-[27px]">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
