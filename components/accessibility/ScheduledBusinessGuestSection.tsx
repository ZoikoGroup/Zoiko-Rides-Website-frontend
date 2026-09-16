"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const travelTypes = [
  {
    title: "Scheduled rides",
    description:
      "A requirement set for a future pickup carries forward to matching at the scheduled time, not just at booking.",
    image: "/images/accessibility/scheduled-ride-wheelchair-boarding.jpg",
    alt: "A driver helping a passenger board a wheelchair-accessible vehicle outside an office building",
  },
  {
    title: "Business / delegated booking",
    description:
      "An arranger booking on someone's behalf passes along the traveler's requirement — program policy and admin visibility stay as configured.",
    image: "/images/accessibility/business-traveler-approaching-vehicle.jpg",
    alt: "A business traveler with a briefcase approaching a Zoiko Rides vehicle",
  },
  {
    title: "Guest travel",
    description:
      "A guest ride keeps the same matching standard as any other trip, without depending on the guest having an account.",
    image: "/images/accessibility/guest-wheelchair-exiting-vehicle.jpg",
    alt: "A passenger using a wheelchair being assisted out of a Zoiko Rides vehicle",
  },
];

export default function ScheduledBusinessGuestSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-12 px-6 sm:px-10 lg:px-[140px]">
        {/* Header */}
        <div className="flex max-w-[720px] flex-col items-start gap-3">
          <span className="font-['Inter'] text-[13px] font-semibold uppercase tracking-[0.78px] text-[#2457ff]">
            Scheduled, Business &amp; Guest Travel
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight tracking-[-0.4px] text-[#12131c] sm:text-4xl md:text-[40px] md:leading-[46px]">
            Your requirement travels with the trip
          </h2>
          <p className="font-['Inter'] text-base leading-relaxed text-[#5a5c6b] sm:text-[16.5px] sm:leading-[25.58px]">
            Whoever books, and however far in advance, the same requirement
            carries through — capacity, policy and market rules stay
            source-controlled throughout.
          </p>
        </div>

        {/* Cards */}
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {travelTypes.map((type) => (
            <div
              key={type.title}
              className="flex flex-col items-start overflow-hidden rounded-[20px] border border-[#e4e2db] bg-white"
            >
              <div className="relative h-[200px] w-full shrink-0">
                <Image
                  src={type.image}
                  alt={type.alt}
                  fill
                  className="object-cover"
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              <div className="flex flex-col items-start gap-[5px] px-5 pt-[19px] pb-5">
                <h3 className="font-['Inter'] text-[15.5px] font-bold leading-[24.8px] text-[#12131c]">
                  {type.title}
                </h3>
                <p className="font-['Inter'] text-[13px] leading-[20.8px] text-[#4b4e57]">
                  {type.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
