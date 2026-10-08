"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const CARDS = [
  {
    code: "SGF",
    name: "Springfield–Branson National Airport",
    location: "Springfield, Missouri, US",
    status: "✓ Available",
    statusColor: "#1E9E6B",
    scope:
      "Scope: standard rideshare pickup only. Accessible vehicles and every product type may not be available for this airport.",
    actions: [
      { label: "Airport rides", variant: "outline" as const, href: "/airport-rides" },
      { label: "Schedule a ride", variant: "filled" as const, href: "/schedule-ride" },
    ],
  },
  {
    code: "SPI",
    name: "Springfield Regional Airport",
    location: "Springfield, Illinois, US",
    status: "◐ Limited",
    statusColor: "#B4790A",
    scope:
      "Scope: arrivals pickup only, curbside zone B. Departure drop-off is not currently published for this airport.",
    actions: [{ label: "Check ride options", variant: "outline" as const, href: "/ride-options" }],
  },
  {
    code: "—",
    name: "Springfield Municipal",
    location: "Springfield, Oregon, US",
    status: "— Not listed",
    statusColor: "#4B5468",
    scope: "We can't confirm this airport from the published directory.",
    actions: [{ label: "Airport rides", variant: "outline" as const, href: "/airport-rides" }],
  },
];

export function SearchResultsSection() {
  return (
    <section id="search-results" className="bg-white px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-20 xl:px-[140px]">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-5">
        <ScrollReveal className="flex items-end justify-between gap-6 lg:flex-col lg:items-start lg:gap-3">
          <div className="flex w-[34%] shrink-0 flex-col gap-2 lg:w-auto lg:gap-3">
            <p className="text-[13px] font-semibold font-heading tracking-[0.26px] text-[#2F5BFF]">
              RESULTS
            </p>
            <h2 className="text-2xl font-bold font-heading tracking-[-0.3px] text-[#0E1320] sm:text-3xl lg:text-[40px]">
              Your search results
              <span className="lg:hidden">.</span>
            </h2>
          </div>
          <p className="min-w-0 flex-1 text-sm font-sans leading-[1.6] text-[#4B5468] lg:max-w-[420px] lg:flex-none lg:text-[15px]">
            Each result shows identity, plain-language status and any scope
            limitation together — never hidden in a tooltip.
          </p>
        </ScrollReveal>

        <div className="flex flex-col gap-3.5 pt-2">
          {CARDS.map((card, index) => (
            <ScrollReveal key={card.name} delay={index * 0.05}>
              <div className="flex flex-col gap-5 rounded-[14px] border border-[#E4E7EF] p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex gap-3.5">
                  <span className="h-fit shrink-0 rounded-lg bg-[#EEF2FF] px-2.5 py-1 text-xs font-bold font-sans text-[#2F5BFF]">
                    {card.code}
                  </span>

                  <div className="flex max-w-[420px] flex-col gap-1.5">
                    <span className="text-[16.5px] font-semibold font-heading text-[#0E1320]">
                      {card.name}
                    </span>
                    <span className="text-[13px] font-sans text-[#4B5468]">
                      {card.location}
                    </span>
                    <span
                      className="text-[13.5px] font-semibold font-sans"
                      style={{ color: card.statusColor }}
                    >
                      {card.status}
                    </span>
                    <p className="text-[12.5px] font-sans leading-[1.6] text-[#4B5468]">
                      {card.scope}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 gap-2.5">
                  {card.actions.map((action) =>
                    action.variant === "filled" ? (
                      <Link
                        key={action.label}
                        href={action.href}
                        className="whitespace-nowrap rounded-full bg-[#2F5BFF] px-[22px] py-[11px] text-sm font-semibold font-heading text-white transition-colors hover:bg-[#2449d6]"
                      >
                        {action.label}
                      </Link>
                    ) : (
                      <Link
                        key={action.label}
                        href={action.href}
                        className="whitespace-nowrap rounded-full border border-[#0E1320] px-[22px] py-[11px] text-sm font-semibold font-heading text-[#0E1320] transition-colors hover:bg-[#0E1320] hover:text-white"
                      >
                        {action.label}
                      </Link>
                    )
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="flex items-center gap-2 pt-1">
          <span className="size-2 shrink-0 rounded-[2px] bg-[#FF6A2B]" />
          <p className="text-xs font-sans text-[#4B5468]">
            Airport names, codes and statuses shown are illustrative
            placeholders — production results render only from the approved
            AirportServicePublicationRegistry.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
