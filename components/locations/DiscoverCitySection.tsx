"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const DISCOVER_CARDS = [
  {
    title: "Nightlife Districts",
    descriptionLine1: "Safe, reliable rides to bars, clubs, and evening",
    descriptionLine2: "venues",
    image: "/images/locations/Background (21).png",
    isGradient: false,
  },
  {
    title: "Business Hubs",
    descriptionLine1: "Professional commute to offices and business",
    descriptionLine2: "centers",
    image: "/images/locations/Background (22).png",
    isGradient: false,
  },
  {
    title: "Tourist Destinations",
    descriptionLine1: "Visit landmarks, museums, and attractions with",
    descriptionLine2: "ease",
    image: "/images/locations/Background (23).png",
    isGradient: false,
  },
  {
    title: "Universities",
    descriptionLine1: "Student discounts and reliable campus rides",
    descriptionLine2: "",
    image: "/images/locations/Background (24).png",
    isGradient: false,
  }
  
];

export function DiscoverCitySection() {
  return (
    <section className="py-20 bg-[#F7F8F9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Heading - Left aligned */}
          <div className="mb-8">
            <h2 className="text-4xl font-bold tracking-tight text-[#0B1528] font-sans leading-10">
              Discover Zoiko in your city
            </h2>
          </div>

          {/* Cards Container with smooth horizontal scrolling on mobile/tablet and grid on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DISCOVER_CARDS.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-[20px] outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] overflow-hidden flex flex-col justify-start items-start shadow-xs hover:shadow-md transition-shadow duration-200"
              >
               
                  <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={card.image!}
                      alt={card.title}
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                

                {/* Content */}
                <div className="p-5 flex flex-col justify-start items-start gap-2 w-full min-h-[108px]">
                  <h3 className="text-[#0B1528] text-base font-semibold font-sans leading-6">
                    {card.title}
                  </h3>
                  <p className="text-[#64748B] text-xs font-normal font-sans leading-4">
                    {card.descriptionLine1}
                    {card.descriptionLine2 && <br />}
                    {card.descriptionLine2}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
