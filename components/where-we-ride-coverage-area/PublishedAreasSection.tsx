"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

type AreaStatus = "active" | "limited";

type ServiceArea = {
  name: string;
  marketLabel: string;
  status: AreaStatus;
  descriptionLines: string[];
  operatingLabel: string;
};

const STATUS_STYLES: Record<
  AreaStatus,
  { label: string; text: string; bg: string; border: string }
> = {
  active: {
    label: "Active",
    text: "text-[#10b981]",
    bg: "bg-[rgba(16,185,129,0.1)]",
    border: "border-[#10b981]",
  },
  limited: {
    label: "Limited",
    text: "text-[#ff6b35]",
    bg: "bg-[rgba(251,146,60,0.1)]",
    border: "border-[#ff6b35]",
  },
};

const SERVICE_AREAS: ServiceArea[] = [
  {
    name: "Downtown Central",
    marketLabel: "Launch Market",
    status: "active",
    descriptionLines: [
      "Core urban district with comprehensive",
      "coverage from 6 AM to midnight. Standard",
      "ride service with guaranteed pickup within 10 minutes.",
    ],
    operatingLabel: "Currently operating",
  },
  {
    name: "Midtown Business",
    marketLabel: "Launch Market",
    status: "active",
    descriptionLines: [
      "Business district with premium service.",
      "Weekday coverage 7 AM to 9 PM, weekend",
      "service until 11 PM. Express pickup available.",
    ],
    operatingLabel: "Currently operating",
  },
  {
    name: "Airport District",
    marketLabel: "Launch Market",
    status: "active",
    descriptionLines: [
      "International airport coverage with dedicated terminals and ground transportation coordination. Special boarding and dropoff rules apply.",
    ],
    operatingLabel: "Currently operating",
  },
  {
    name: "Communities",
    marketLabel: "Launch Market",
    status: "active",
    descriptionLines: [
      "Residential neighborhoods with scheduled",
      "coverage during peak hours. Full service",
      "available 7 AM to 10 PM. Request booking",
      "available anytime.",
    ],
    operatingLabel: "Currently operating",
  },
  {
    name: "Harbor District",
    marketLabel: "Launch Market",
    status: "limited",
    descriptionLines: [
      "Waterfront and entertainment district.",
      "Weekend and evening service (5 PM - 2 AM). Availability subject to local event scheduling.",
    ],
    operatingLabel: "Scheduled coverage",
  },
  {
    name: "Campus District",
    marketLabel: "Launch Market",
    status: "active",
    descriptionLines: [
      "University and educational institutions. Full",
      "coverage during academic year. Residential",
      "campus pickup points and transportation",
      "centers included.",
    ],
    operatingLabel: "Currently operating",
  },
];

export default function PublishedAreasSection() {
  return (
    <section
      id="published-areas"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-8 sm:px-10 lg:px-[140px]">
        <div className="flex flex-col items-start gap-2 text-left lg:items-center lg:text-center">
          <h2 className="font-['Space_Grotesk'] text-[32px] font-bold leading-[51.2px] text-[#1a1d29] lg:text-[40px] lg:leading-[64px]">
            Our service areas
          </h2>

          <p className="max-w-[700px] font-['Inter'] text-base leading-[25.6px] text-[#666]">
            View all current and upcoming service areas where Zoiko Rides
            operates.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_AREAS.map((area) => {
            const statusStyle = STATUS_STYLES[area.status];

            return (
              <div
                key={area.name}
                className="flex flex-col gap-6 rounded-2xl border-2 border-[#d1d3d8] bg-white p-8"
              >
                <div className="flex items-start justify-between gap-4 lg:items-center">
                  <div className="flex flex-col">
                    <h3 className="font-['Space_Grotesk'] text-[18px] font-bold leading-[28.8px] text-[#1a1d29] lg:text-base">
                      {area.name}
                    </h3>

                    <p className="font-['Inter'] text-[13px] font-medium leading-[20.8px] text-[#666]">
                      {area.marketLabel}
                    </p>
                  </div>

                  <span
                    className={`inline-flex min-w-[120px] shrink-0 items-center justify-center rounded-lg border px-4 py-[7px] font-['Space_Grotesk'] text-xs font-semibold uppercase leading-[19.2px] ${statusStyle.text} ${statusStyle.bg} ${statusStyle.border}`}
                  >
                    {statusStyle.label}
                  </span>
                </div>

                <p className="font-['Inter'] text-sm leading-[22.4px] text-[#666]">
                  {area.descriptionLines.map((line, idx) => (
                    <span key={idx}>
                      {line}
                      {idx < area.descriptionLines.length - 1 && (
                        <br className="hidden lg:inline" />
                      )}
                    </span>
                  ))}
                </p>

                <div className="flex items-center justify-between border-t border-[#d1d3d8] pt-6 lg:pt-2">
                  <span className="font-['Inter'] text-xs font-semibold leading-[19.2px] text-[#10b981]">
                    ✓ {area.operatingLabel}
                  </span>

                  {/* View details - commented out */}
                  {/*
                  <span className="font-['Inter'] text-[13px] font-semibold leading-[20.8px] text-[#4a5fd9]">
                    View details →
                  </span>
                  */}
                </div>
              </div>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}