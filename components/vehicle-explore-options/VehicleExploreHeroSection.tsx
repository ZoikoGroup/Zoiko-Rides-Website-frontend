"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Info, ChevronDown, ArrowLeft } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface VehicleExploreHeroSectionProps {
  selectedCity?: string;
  onCityChange?: (city: string) => void;
  onShowOptions?: (city: string) => void;
}

export function VehicleExploreHeroSection({
  selectedCity = "Seattle",
  onCityChange,
  onShowOptions,
}: VehicleExploreHeroSectionProps) {
  const [city, setCity] = useState(selectedCity);
  const [country] = useState("United States");

  const handleCitySelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setCity(val);
    if (onCityChange) {
      onCityChange(val);
    }
  };

  const handleShowOptions = () => {
    if (onShowOptions) {
      onShowOptions(city);
    } else {
      const targetId =
        city === "Seattle"
          ? "market-seattle"
          : city === "Portland"
          ? "market-portland"
          : city === "Denver"
          ? "market-denver"
          : "market-location";
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <section className="relative w-full bg-white py-12 sm:py-16 lg:py-20 border-b border-neutral-100">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Heading, Subtitle & Info */}
          <ScrollReveal className="lg:col-span-7 flex flex-col items-start gap-6">
            <div className="space-y-4 max-w-[580px]">
              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-semibold font-heading text-[#12131C] leading-[1.12] tracking-tight">
                Explore ways to <br />
                continue without a <br />
                vehicle
              </h1>
              <p className="text-base sm:text-lg font-normal font-sans text-neutral-600 leading-relaxed max-w-[520px]">
                Available paths depend on your market and current programs. We&apos;ll show only options that are published for your selected location.
              </p>
            </div>

            {/* Reassurance Disclaimer Callout */}
            <div className="max-w-[520px] w-full pt-4 bg-transparent flex items-start gap-3 text-neutral-600">
              <div className="w-5 h-5 mt-0.5 text-[#2457FF] shrink-0">
                <Info className="w-5 h-5" />
              </div>
              <p className="text-sm font-normal font-sans text-neutral-600 leading-snug">
                Seeing an option does not guarantee driver acceptance, vehicle availability or vehicle eligibility.
              </p>
            </div>

            {/* Back Button Link */}
            <div className="pt-2">
              <Link
                href="/vehicle-requirements"
                className="h-12 min-h-[48px] px-6 bg-white hover:bg-neutral-50 active:bg-neutral-100 text-[#12131C] rounded-xl border border-neutral-300 text-base font-semibold font-sans inline-flex items-center justify-center gap-2 transition-all duration-200"
              >
                Back to Vehicle Requirements
              </Link>
            </div>
          </ScrollReveal>

          {/* Right Column: "Where do you want to drive?" Card */}
          <ScrollReveal delay={0.15} className="lg:col-span-5 flex justify-center lg:justify-end">
            <div
              id="market-selector-card"
              className="w-full max-w-[520px] bg-white rounded-3xl shadow-[0px_24px_60px_0px_rgba(36,87,255,0.12)] border border-neutral-100 flex flex-col overflow-hidden"
            >
              {/* Header Banner Image */}
              <div className="relative w-full h-36 bg-neutral-100 overflow-hidden">
                <Image
                  src="/images/vehicle-explore-options/Hero market search phone.png"
                  alt="Search market for driving options"
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 520px"
                />
              </div>

              {/* Form Content */}
              <div className="p-6 sm:p-7 flex flex-col gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-semibold font-heading text-[#12131C] leading-snug">
                    Where do you want to drive?
                  </h2>
                  <p className="text-sm font-normal font-sans text-neutral-500 mt-1">
                    Choose your market to see the options published there.
                  </p>
                </div>

                {/* Country Field */}
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold font-sans text-[#12131C]">
                    Country
                  </label>
                  <div className="relative">
                    <div className="w-full h-12 px-4 bg-white rounded-xl border border-neutral-300 flex items-center justify-between text-base font-medium font-sans text-[#12131C]">
                      <span>{country}</span>
                      <ChevronDown className="w-4 h-4 text-[#12131C]" />
                    </div>
                  </div>
                </div>

                {/* City Field */}
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold font-sans text-[#12131C]">
                    City or operating area
                  </label>
                  <div className="relative">
                    <select
                      value={city}
                      onChange={handleCitySelect}
                      className="w-full h-12 pl-4 pr-10 bg-white rounded-xl border border-neutral-300 text-base font-medium font-sans text-[#12131C] appearance-none focus:outline-none focus:ring-2 focus:ring-[#2457FF]/30 focus:border-[#2457FF] cursor-pointer"
                    >
                      <option value="Seattle">Seattle</option>
                      <option value="Portland">Portland</option>
                      <option value="Denver">Denver</option>
                      <option value="Other">Other / Not Listed</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#12131C] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* Submit CTA */}
                <button
                  type="button"
                  onClick={handleShowOptions}
                  className="w-full h-12 px-6 bg-[#2457FF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-full text-base font-semibold font-sans inline-flex items-center justify-center transition-all duration-200 shadow-md shadow-blue-500/20"
                >
                  Show my options
                </button>

                {/* Microcopy */}
                <p className="text-center text-xs font-normal font-sans text-neutral-500">
                  We don&apos;t create an application or ask for vehicle details here.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
