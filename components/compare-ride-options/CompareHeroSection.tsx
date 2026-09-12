"use client";

import { useState } from "react";
import { Flag, Info, MapPin, Navigation, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function CompareHeroSection() {
  const [pickup, setPickup] = useState("Riverside Mall");
  const [destination, setDestination] = useState("Downtown Transit Center");
  const [timing, setTiming] = useState<"now" | "schedule">("now");

  return (
    <section className="bg-gray-900 py-16 lg:py-20 overflow-hidden text-white">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Heading & Value props */}
          <ScrollReveal className="lg:col-span-6 flex flex-col justify-start items-start gap-4">
            <div className="text-yellow-500 text-xs font-semibold font-heading tracking-tight uppercase">
              RIDE / RIDE OPTIONS
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold font-heading leading-tight sm:leading-[52px] text-white">
              Compare ride options for your trip
            </h1>

            <div className="w-24 h-1 bg-yellow-500 rounded-full my-1" />

            <p className="text-slate-300 text-base font-normal font-sans leading-relaxed max-w-lg">
              Your pickup, destination and timing determine what&apos;s currently eligible. Price,
              timing and availability can still change before you confirm.
            </p>

            {/* 3 Value Badges */}
            <div className="pt-4 grid grid-cols-3 gap-6 w-full max-w-lg">
              <div className="flex flex-col gap-0.5">
                <div className="text-white text-xl font-bold font-heading">Live</div>
                <div className="text-gray-400 text-xs font-normal font-sans leading-5">
                  Checked for this exact trip
                </div>
              </div>

              <div className="flex flex-col gap-0.5">
                <div className="text-white text-xl font-bold font-heading">Current</div>
                <div className="text-gray-400 text-xs font-normal font-sans leading-5">
                  Not a cached marketing price
                </div>
              </div>

              <div className="flex flex-col gap-0.5">
                <div className="text-white text-xl font-bold font-heading">Optional</div>
                <div className="text-gray-400 text-xs font-normal font-sans leading-5">
                  Add assistance requirements
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Interactive Trip Query Card */}
          <ScrollReveal delay={0.1} className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[560px] p-6 sm:p-8 bg-white rounded-[20px] shadow-[0px_30px_60px_-20px_rgba(0,0,0,0.50)] flex flex-col gap-4 text-zinc-900">
              {/* Pickup Input Box */}
              <div className="px-4 py-3 rounded-[10px] outline outline-1 outline-offset-[-1px] outline-stone-200 flex flex-col gap-1 focus-within:outline-blue-600 transition-all">
                <div className="flex items-center gap-2">
                  <MapPin className="size-3.5 text-blue-600 shrink-0" />
                  <span className="text-zinc-500 text-xs font-bold font-heading tracking-tight">
                    PICKUP
                  </span>
                </div>
                <input
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder="Enter pickup location"
                  className="w-full text-zinc-900 text-base font-normal font-sans outline-none bg-transparent placeholder:text-gray-400"
                />
              </div>

              {/* Destination Input Box */}
              <div className="px-4 py-3 rounded-[10px] outline outline-1 outline-offset-[-1px] outline-stone-200 flex flex-col gap-1 focus-within:outline-blue-600 transition-all">
                <div className="flex items-center gap-2">
                  <Flag className="size-3.5 text-blue-600 shrink-0" />
                  <span className="text-zinc-500 text-xs font-bold font-heading tracking-tight">
                    DESTINATION
                  </span>
                </div>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Where to?"
                  className="w-full text-zinc-900 text-base font-normal font-sans outline-none bg-transparent placeholder:text-gray-400"
                />
              </div>

              {/* Now / Schedule Toggle */}
              <div className="pt-1 flex flex-col gap-3">
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setTiming("now")}
                    className={`flex-1 py-3 px-6 rounded-full font-bold font-sans text-base transition-all cursor-pointer ${
                      timing === "now"
                        ? "bg-zinc-900 text-white shadow-sm"
                        : "outline outline-1 outline-offset-[-1px] outline-zinc-900 text-zinc-900 hover:bg-zinc-50"
                    }`}
                  >
                    Now
                  </button>
                  <button
                    type="button"
                    onClick={() => setTiming("schedule")}
                    className={`flex-1 py-3 px-6 rounded-full font-bold font-sans text-base transition-all cursor-pointer ${
                      timing === "schedule"
                        ? "bg-zinc-900 text-white shadow-sm"
                        : "outline outline-1 outline-offset-[-1px] outline-zinc-900 text-zinc-900 hover:bg-zinc-50"
                    }`}
                  >
                    Schedule
                  </button>
                </div>

                {/* Compare Button */}
                <button
                  type="button"
                  className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-full font-bold font-sans text-base text-white text-center transition-all shadow-md cursor-pointer"
                >
                  Compare ride options
                </button>
              </div>

              {/* Bottom Notice */}
              <div className="pt-3 border-t border-stone-200 flex items-start gap-2">
                <Info className="size-3 text-zinc-500 shrink-0 mt-0.5" />
                <p className="text-zinc-500 text-xs font-normal font-sans leading-relaxed">
                  Comparison enables once pickup and destination are entered. Add assistance
                  requirements if this trip needs them.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
