"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const PARTNERSHIP_PATHS = [
  {
    image: "/images/fleet-enquries/Rectangle 5.png",
    id: "fleet-operator",
    title: "Fleet Operator",
    description: "Manage multiple vehicles and drivers.",
  },
  {
    image: "/images/fleet-enquries/Rectangle 5 (1).png",
    id: "transport-partner",
    title: "Transport Partner",
    description: "Taxi, PHV, or regulated operator.",
  },
  {
    image: "/images/fleet-enquries/Rectangle 5 (2).png",
    id: "technical-integration",
    title: "Technical Integration",
    description: "Dispatch platform or API integration.",
  },
  {
    image: "/images/fleet-enquries/Rectangle 5 (3).png",
    id: "not-sure",
    title: "Not Sure",
    description: "We'll help you figure it out.",
  },
];

export function ChoosePartnershipPathSection() {
  const [selectedPath, setSelectedPath] = useState<string>("fleet-operator");

  return (
    <section id="enquiry-form" className="bg-white py-16 sm:py-20 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-start gap-8">
          {/* Header */}
          <ScrollReveal className="max-w-[700px] flex flex-col gap-2 sm:gap-3">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] leading-10">
              Choose your partnership path
            </h2>
            <p className="text-base font-normal text-[#64748B] font-sans leading-7">
              Select the option that best describes your operation.
            </p>
          </ScrollReveal>

          {/* 4 Cards 2x2 Grid */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
            {PARTNERSHIP_PATHS.map((item, index) => {
              const isSelected = selectedPath === item.id;
              return (
                <ScrollReveal
                  key={item.id}
                  delay={index * 0.08}
                  className="h-full"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedPath(item.id)}
                    className={`w-full h-full bg-white rounded-[20px] p-6 sm:p-8 outline outline-2 outline-offset-[-2px] transition-all duration-200 shadow-sm flex items-center gap-4 sm:gap-6 text-left cursor-pointer ${
                      isSelected
                        ? "outline-[#245DFF] bg-blue-50/10 shadow-md"
                        : "outline-[#E2E8F0] hover:outline-[#CBD5E1]"
                    }`}
                  >
                    <div className="relative w-40 h-24 sm:w-44 sm:h-24 rounded-lg overflow-hidden shrink-0">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover rounded-lg"
                        sizes="(max-width: 640px) 160px, 176px"
                      />
                    </div>
                    <div className="flex flex-col justify-center items-start gap-1">
                      <h3 className="text-xl font-bold font-heading text-[#0F172A] leading-7 sm:leading-8">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-normal text-[#64748B] font-sans leading-5 sm:leading-6">
                        {item.description}
                      </p>
                    </div>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

