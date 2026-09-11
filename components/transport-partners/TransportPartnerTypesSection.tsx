"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const PARTNER_TYPES = [
  {
    image: "/images/fleet-transport/Background (3).png",
    title: "Independent Drivers",
    description: "Direct onboarding with driver support.",
  },
  {
    image: "/images/fleet-transport/Background@2x.png",
    title: "Taxi Operators",
    description: "Regulated mobility integration.",
  },
  {
    image: "/images/fleet-transport/Background (4).png",
    title: "Private Hire Fleets",
    description: "Enterprise fleet partnerships.",
  },
  {
    image: "/images/fleet-transport/Background (5).png",
    title: "Accessible Transport",
    description: "Capability-specific fulfillment.",
  },
];

export function TransportPartnerTypesSection() {
  return (
    <section className="bg-[#0B1536] text-white py-16 sm:py-20 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-center gap-10">
          {/* Header */}
          <ScrollReveal className="text-center max-w-[800px]">
            <h2 className="text-3xl sm:text-3xl font-bold font-heading text-white leading-tight">
              What kind of transport partner are you?
            </h2>
          </ScrollReveal>

          {/* 4 Partner Cards Grid */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PARTNER_TYPES.map((partner, index) => (
              <ScrollReveal
                key={partner.title}
                delay={index * 0.08}
                className="h-full"
              >
                <div className="h-full bg-white/10 hover:bg-white/[0.14] transition-colors rounded-xl p-4 flex flex-col items-center justify-start gap-4 text-center border border-white/10 shadow-sm">
                  {/* Photo Header */}
                  <div className="relative aspect-[228/115] w-full rounded-lg overflow-hidden border border-white/10">
                    <Image
                      src={partner.image}
                      alt={partner.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-col items-center gap-1.5 pt-1">
                    <h3 className="text-lg sm:text-xm font-bold font-heading text-white leading-snug">
                      {partner.title}
                    </h3>
                    <p className="text-xs font-normal text-white/80 font-sans leading-relaxed">
                      {partner.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
