"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const specialAreas = [
  {
    title: "Airports:",
    body: " Airport pickup and dropoff follows separate operational rules and safety requirements.",
    linkLabel: "View airport service info →",
    href: "/airports-served",
  },
  {
    title: "Accessibility:",
    body: " We offer accessibility services in covered areas, but specific vehicle or driver capabilities depend on real-time availability. Request your accommodation when booking.",
  },
  {
    title: "Corporate and VIP programs:",
    body: " If you're enrolled in a corporate account or special program, additional geographic or service eligibility may apply beyond standard coverage areas.",
  },
];

export default function BoundariesSpecialAreasSection() {
  return (
    <section className="w-full bg-[#fbfcff] py-14 lg:hidden">
      <ScrollReveal className="mx-auto flex w-full flex-col items-start gap-8 px-6">
        <div className="flex flex-col items-start gap-2">
          <h2 className="font-['Space_Grotesk'] text-[32px] font-bold leading-[51.2px] text-[#1a1d29]">
            Boundaries and special areas
          </h2>
          <p className="font-['Inter'] text-base leading-[25.6px] text-[#666]">
            Important information about coverage boundaries and specially
            governed areas.
          </p>
        </div>

        <div className="flex w-full flex-col gap-6 rounded-2xl bg-white p-6">
          <h3 className="font-['Space_Grotesk'] text-lg font-bold leading-[28.8px] text-[#1a1d29]">
            Understanding boundaries
          </h3>
          <p className="font-['Inter'] text-base leading-[28.8px] text-[#666]">
            Coverage zone boundaries are determined by operational
            requirements, regulatory approval, and service capacity. A
            location appearing inside a service area on our map does not
            guarantee the exact boundary is your street. For precise
            eligibility of a specific address, enter it in the coverage
            checker above. Map edges may represent simplified boundaries and
            should not be treated as precise legal or booking guarantees.
          </p>

          <h3 className="pt-1 font-['Space_Grotesk'] text-lg font-bold leading-[28.8px] text-[#1a1d29]">
            Special areas with separate rules
          </h3>

          <div className="flex flex-col gap-6 border-t border-[#d1d3d8] pt-6">
            {specialAreas.map((area) => (
              <p key={area.title} className="font-['Inter'] text-base leading-[25.6px] text-[#666]">
                <span className="font-bold">{area.title}</span>
                {area.body}
                {area.linkLabel && (
                  <>
                    {" "}
                    <Link
                      href={area.href ?? "#"}
                      className="font-semibold text-[#4a5fd9] underline"
                    >
                      {area.linkLabel}
                    </Link>
                  </>
                )}
              </p>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
