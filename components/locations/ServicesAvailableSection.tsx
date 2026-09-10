"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface ServiceCard {
  title: string;
  hasLineBreakTitle?: boolean;
  titlePart1?: string;
  titlePart2?: string;
  descriptionLine1: string;
  descriptionLine2: string;
  badge: string;
}

const SERVICES_DATA: ServiceCard[] = [
  {
    title: "Standard Rides",
    descriptionLine1: "Everyday reliable and",
    descriptionLine2: "affordable ride option",
    badge: "Available",
  },
  {
    title: "Scheduled Rides",
    descriptionLine1: "Plan ahead for",
    descriptionLine2: "appointments and events",
    badge: "Available",
  },
  {
    title: "Airport Transfers",
    descriptionLine1: "Reliable airport pickup",
    descriptionLine2: "and drop services",
    badge: "Available",
  },
  {
    title: "Accessibility Services",
    hasLineBreakTitle: true,
    titlePart1: "Accessibility",
    titlePart2: "Services",
    descriptionLine1: "Wheelchair accessible",
    descriptionLine2: "ride options",
    badge: "City Specific",
  },
  {
    title: "Zoiko Business",
    descriptionLine1: "Corporate and team",
    descriptionLine2: "travel management",
    badge: "Limited Cities",
  },
];

export function ServicesAvailableSection() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Heading - Left aligned */}
          <div className="mb-8">
            <h2 className="text-4xl font-bold tracking-tight text-[#0B1528] font-sans leading-10">
              What&apos;s available in your city?
            </h2>
          </div>

          {/* 5 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 justify-center items-start">
            {SERVICES_DATA.map((srv) => (
              <div
                key={srv.title}
                className="w-full bg-white rounded-[20px] outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] px-7 pt-7 pb-12 flex flex-col justify-start items-center gap-3 text-center shadow-xs hover:shadow-md transition-shadow duration-200"
              >
                {/* Title */}
                <div className="pt-1 flex flex-col justify-start items-center min-h-[48px]">
                  {srv.hasLineBreakTitle ? (
                    <div className="text-center text-[#0B1528] text-base font-semibold font-sans leading-6">
                      {srv.titlePart1}
                      <br />
                      {srv.titlePart2}
                    </div>
                  ) : (
                    <div className="text-center text-[#0B1528] text-base font-semibold font-sans leading-6">
                      {srv.title}
                    </div>
                  )}
                </div>

                {/* Description */}
                <div className="flex flex-col justify-start items-center">
                  <p className="text-center text-[#64748B] text-xs font-normal font-sans leading-5">
                    {srv.descriptionLine1}
                    <br />
                    {srv.descriptionLine2}
                  </p>
                </div>

                {/* Badge */}
                <div className="mt-2 px-2 pt-1.5 pb-1 bg-[#F7F8F9] rounded-md outline outline-1 outline-offset-[-1px] outline-[#BFDBFE] inline-flex justify-center items-center">
                  <span className="text-center text-[#245DFF] text-[10px] font-semibold font-sans leading-4">
                    {srv.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
