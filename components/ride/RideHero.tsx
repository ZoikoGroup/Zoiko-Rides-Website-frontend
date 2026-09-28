"use client";

import Link from "next/link";
import { useState } from "react";
import { Info, MapPin, Navigation } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Eyebrow, PillButton } from "@/components/shared/SectionUI";

export default function RideHero() {
  const [timing, setTiming] = useState<"now" | "schedule">("now");

  return (
    <section className="w-full overflow-hidden bg-[#0b1626] py-14 sm:py-16">
      <div className="mx-auto grid w-full max-w-[1160px] items-start gap-10 px-5 sm:px-8 lg:grid-cols-[460px_1fr] lg:gap-16 xl:px-0">
        {/* LEFT CONTENT */}
        <ScrollReveal className="flex flex-col items-start gap-3.5">
          <Eyebrow tone="accent">Ride with Zoiko Rides</Eyebrow>

          <h1 className="font-['Space_Grotesk'] text-4xl font-bold leading-tight text-white sm:text-5xl sm:leading-[52px]">
            Ride with Zoiko
            <br />
            Rides
          </h1>

          <div className="h-1 w-24 bg-[#f5a524]" />

          <p className="max-w-96 font-['Inter'] text-base leading-7 text-[#c3cde0]">
            Request a ride now or plan ahead where available. See the ride
            state, price basis, safety context and next step clearly through
            the journey.
          </p>

          <div className="flex flex-wrap gap-3.5 pt-3.5">
            <PillButton href="/get-a-ride">Get a ride</PillButton>
            <PillButton href="#how-it-works" variant="outlineLight">
              How it works
            </PillButton>
          </div>

          <div className="mt-4 flex w-full items-start gap-3.5 border-t border-[#1f2d45] pt-6">
            <Info className="mt-1 size-3.5 shrink-0 text-[#8e9bb5]" strokeWidth={1.8} />
            <p className="font-['Inter'] text-base leading-6 text-[#8e9bb5]">
              Availability varies by market. Safety controls are in-trip, while
              price and availability are confirmed during the ride request.
            </p>
          </div>
        </ScrollReveal>

        {/* RIGHT BOOKING CARD */}
        <ScrollReveal delay={0.15}>
          <form
            onSubmit={(event) => event.preventDefault()}
            className="flex w-full flex-col gap-3.5 rounded-[20px] bg-white p-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] sm:p-7"
          >
            <label className="flex flex-col gap-1 rounded-[10px] border border-[#e8e4dc] px-4 pb-3.5 pt-3 transition-colors duration-300 focus-within:border-[#2457ff] hover:border-[#9db2ff]">
              <span className="flex items-center gap-1.5 font-['Inter'] text-xs font-bold leading-5 tracking-tight text-[#6b6f78]">
                <MapPin className="size-3 text-[#2457ff]" strokeWidth={2} />
                PICKUP
              </span>
              <input
                type="text"
                placeholder="Enter pickup location"
                className="w-full bg-transparent font-['Inter'] text-base leading-6 text-[#0f1a2e] placeholder:text-[#a0a3ab] focus:outline-none"
              />
              <button
                type="button"
                className="self-start font-['Inter'] text-xs font-semibold leading-5 text-[#2457ff] hover:underline"
              >
                Use my location
              </button>
            </label>

            <label className="flex flex-col gap-1 rounded-[10px] border border-[#e8e4dc] px-4 py-3 transition-colors duration-300 focus-within:border-[#2457ff] hover:border-[#9db2ff]">
              <span className="flex items-center gap-1.5 font-['Inter'] text-xs font-bold leading-5 tracking-tight text-[#6b6f78]">
                <Navigation className="size-3 text-[#2457ff]" strokeWidth={2} />
                DESTINATION
              </span>
              <input
                type="text"
                placeholder="Where are you going?"
                className="w-full bg-transparent font-['Inter'] text-base leading-6 text-[#0f1a2e] placeholder:text-[#a0a3ab] focus:outline-none"
              />
            </label>

            <div className="flex flex-col gap-2.5 pt-1">
              <div className="grid grid-cols-2 gap-2.5">
                {(["now", "schedule"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setTiming(option)}
                    aria-pressed={timing === option}
                    className={`rounded-full border border-[#0f1a2e] px-6 py-3.5 font-['Inter'] text-base font-semibold capitalize transition-all duration-300 ${
                      timing === option
                        ? "bg-[#0f1a2e] text-white"
                        : "text-[#0f1a2e] hover:bg-[#0f1a2e]/5"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <Link
                href={timing === "now" ? "/get-a-ride" : "/schedule-ride"}
                className="flex w-full items-center justify-center rounded-full bg-[#2457ff] px-6 py-3.5 font-['Inter'] text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1c46d6] hover:shadow-lg"
              >
                {timing === "now" ? "Get a ride" : "Schedule a ride"}
              </Link>
            </div>

            <div className="flex items-start gap-2 border-t border-[#e8e4dc] pt-4">
              <Info className="mt-0.5 size-3.5 shrink-0 text-[#6b6f78]" strokeWidth={1.8} />
              <p className="font-['Inter'] text-xs leading-5 text-[#6b6f78]">
                Manual entry always works. Signing in isn&apos;t required to
                start.
              </p>
            </div>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
