"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Info } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { FutureProgramNotificationModal } from "./FutureProgramNotificationModal";

interface MarketOptionsSectionProps {
  onEditMarket?: () => void;
}

export function MarketOptionsSection({ onEditMarket }: MarketOptionsSectionProps) {
  const [isNotifyOpen, setIsNotifyOpen] = useState(false);
  const [notifyMarket, setNotifyMarket] = useState("Seattle");

  const handleEditMarket = () => {
    if (onEditMarket) {
      onEditMarket();
    } else {
      const el = document.getElementById("market-selector-card");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  const handleOpenNotify = (marketName: string) => {
    setNotifyMarket(marketName);
    setIsNotifyOpen(true);
  };

  return (
    <>
      <div id="market-options" className="w-full bg-white flex flex-col">
        {/* ================= 1. SEATTLE SECTION ================= */}
        <section id="market-seattle" className="w-full py-12 sm:py-16 border-b border-neutral-100">
          <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-8">
            <ScrollReveal className="flex flex-col sm:flex-col sm:items-start justify-start gap-4">
              <h2 className="text-3xl sm:text-4xl font-semibold font-heading text-[#12131C] leading-tight">
                Options published in Seattle
              </h2>
              <p className="text-base sm:text-xm  font-normal font-sans text-neutral-600 leading-relaxed">
                Choose the option that fits you. Nothing is selected for you.
              </p>

              {/* Location Pill */}
              <div className="inline-flex items-center gap-2.5 pl-4 pr-2 py-1.5 bg-neutral-100 rounded-full border border-neutral-200 self-start sm:self-auto">
                <MapPin className="w-4 h-4 text-[#2457FF]" />
                <span className="text-sm font-semibold font-sans text-[#12131C]">
                  Seattle, United States
                </span>
                <button
                  type="button"
                  onClick={handleEditMarket}
                  className="px-3.5 py-1.5 bg-white hover:bg-neutral-50 rounded-full border border-neutral-200 text-xs font-semibold font-sans text-[#2457FF] transition-colors"
                >
                  Edit market
                </button>
              </div>
            </ScrollReveal>

            {/* Seattle 3 Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
              {/* Card 1: Drive with a participating fleet */}
              <ScrollReveal delay={0.1} className="flex">
                <div className="w-full bg-white rounded-[20px] border border-neutral-200 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <div className="relative w-full h-48 bg-neutral-100">
                    <Image
                      src="/images/vehicle-explore-options/Driver standing beside a fleet vehicle.png"
                      alt="Drive with a participating fleet"
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      {/* Badge */}
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-neutral-100 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-600" />
                        <span className="text-xs font-semibold font-sans text-cyan-700">
                          Path available
                        </span>
                      </div>

                      <h3 className="text-xl font-semibold font-heading text-[#12131C] leading-snug">
                        Drive with a participating fleet
                      </h3>

                      <p className="text-base font-normal font-sans text-neutral-600 leading-relaxed">
                        Some fleets in your market provide vehicles to drivers they work with.
                      </p>

                      {/* Disclaimer Box */}
                      <div className="p-3 bg-neutral-50 rounded-[10px] text-xs font-normal font-sans text-neutral-500 leading-relaxed border border-neutral-100">
                        Fleets make their own decisions. This doesn&apos;t guarantee a vehicle, acceptance or shifts.
                      </div>
                    </div>

                    <div className="pt-2">
                      <Link
                        href="/fleets-and-transport-partners"
                        className="w-full h-12 px-6 bg-[#2457FF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-full text-base font-semibold font-sans inline-flex items-center justify-center transition-all duration-200 shadow-sm"
                      >
                        Find participating fleets
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Card 2: Start your application now */}
              <ScrollReveal delay={0.2} className="flex">
                <div className="w-full bg-white rounded-[20px] border border-neutral-200 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <div className="relative w-full h-48 bg-neutral-100">
                    <Image
                      src="/images/vehicle-explore-options/Person using a phone.png"
                      alt="Start your driver application"
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      {/* Badge */}
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-neutral-100 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-600" />
                        <span className="text-xs font-semibold font-sans text-cyan-700">
                          Path available
                        </span>
                      </div>

                      <h3 className="text-xl font-semibold font-heading text-[#12131C] leading-snug">
                        Start your application now
                      </h3>

                      <p className="text-base font-normal font-sans text-neutral-600 leading-relaxed">
                        Begin your driver application and add vehicle details later.
                      </p>

                      {/* Disclaimer Box */}
                      <div className="p-3 bg-neutral-50 rounded-[10px] text-xs font-normal font-sans text-neutral-500 leading-relaxed border border-neutral-100">
                        You&apos;ll still need an eligible vehicle before you can be activated.
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <Link
                        href="/drive-application"
                        className="h-12 px-6 bg-[#2457FF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-full text-base font-semibold font-sans inline-flex items-center justify-center transition-all duration-200 shadow-sm"
                      >
                        Start application
                      </Link>
                      <Link
                        href="/drive-how-driving-works"
                        className="text-sm font-semibold font-sans text-[#2457FF] underline hover:text-blue-700 transition-colors"
                      >
                        How this works
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Card 3: Hear about future vehicle programs */}
              <ScrollReveal delay={0.3} className="flex">
                <div className="w-full bg-white rounded-[20px] border border-neutral-200 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <div className="relative w-full h-48 bg-neutral-100">
                    <Image
                      src="/images/vehicle-explore-options/Travelers with luggage at the curb.png"
                      alt="Hear about future vehicle programs"
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                    />
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      {/* Badge */}
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2457FF]" />
                        <span className="text-xs font-semibold font-sans text-[#2457FF]">
                          Notifications available
                        </span>
                      </div>

                      <h3 className="text-xl font-semibold font-heading text-[#12131C] leading-snug">
                        Hear about future vehicle programs
                      </h3>

                      <p className="text-base font-normal font-sans text-neutral-600 leading-relaxed">
                        Get one email if a new vehicle-access program is published in your market.
                      </p>

                      {/* Disclaimer Box */}
                      <div className="p-3 bg-neutral-50 rounded-[10px] text-xs font-normal font-sans text-neutral-500 leading-relaxed border border-neutral-100">
                        Only for this purpose. You can unsubscribe any time. No launch dates are promised.
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => handleOpenNotify("Seattle")}
                        className="w-full h-12 px-6 bg-[#2457FF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-full text-base font-semibold font-sans inline-flex items-center justify-center transition-all duration-200 shadow-sm"
                      >
                        Set up a notification
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ================= 2. PORTLAND SECTION (2-COLUMN SPLIT DESIGN) ================= */}
        <section id="market-portland" className="w-full py-16 sm:py-20 bg-white border-b border-neutral-100">
          <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              {/* Left Column: Heading, Subtitle & Market Pill */}
              <ScrollReveal className="lg:col-span-6 xl:col-span-6 flex flex-col items-start gap-6 pt-2">
                <div className="space-y-3">
                  <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold font-heading text-[#12131C] leading-tight">
                    Options published <br />
                    in Portland
                  </h2>
                  <p className="text-xs sm:text-sm font-normal font-sans text-neutral-500 leading-relaxed">
                    Choose the option that fits you. Nothing is selected for you.
                  </p>
                </div>

                {/* Location Pill */}
                <div className="inline-flex items-center gap-2.5 pl-4 pr-2 py-1.5 bg-neutral-100 rounded-full border border-neutral-200">
                  <MapPin className="w-4 h-4 text-[#2457FF]" />
                  <span className="text-sm font-semibold font-sans text-[#12131C]">
                    Portland, United States
                  </span>
                  <button
                    type="button"
                    onClick={handleEditMarket}
                    className="px-3.5 py-1.5 bg-white hover:bg-neutral-50 rounded-full border border-neutral-200 text-xs font-semibold font-sans text-[#2457FF] transition-colors"
                  >
                    Edit market
                  </button>
                </div>
              </ScrollReveal>

              {/* Right Column: Card + Resume Subtext */}
              <ScrollReveal delay={0.15} className="lg:col-span-6 xl:col-span-6 flex flex-col items-start lg:items-center">
                <div className="w-full max-w-[390px] flex flex-col gap-4">
                  {/* Single Card: Start your application now */}
                  <div className="w-full bg-white rounded-[20px] border border-neutral-200 flex flex-col overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="relative w-full h-48 bg-neutral-100">
                      <Image
                        src="/images/vehicle-explore-options/Person using a phone (1).png"
                        alt="Driver applicant in Portland"
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 768px) 100vw, 390px"
                      />
                    </div>

                    <div className="p-6 flex flex-col gap-5">
                      {/* Badge */}
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-neutral-100 rounded-full self-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-600" />
                        <span className="text-xs font-semibold font-sans text-cyan-700">
                          Path available
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold font-heading text-[#12131C] leading-snug">
                          Start your application now
                        </h3>
                        <p className="text-base font-normal font-sans text-neutral-600 leading-relaxed">
                          Begin your driver application and add vehicle details later.
                        </p>
                      </div>

                      {/* Disclaimer Box */}
                      <div className="p-3 bg-neutral-50 rounded-[10px] text-xs font-normal font-sans text-neutral-500 leading-relaxed border border-neutral-100">
                        You&apos;ll still need an eligible vehicle before you can be activated.
                      </div>

                      {/* CTAs */}
                      <div className="pt-2 flex flex-wrap items-center gap-4">
                        <Link
                          href="/drive-application"
                          className="h-12 px-6 bg-[#2457FF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-full text-base font-semibold font-sans inline-flex items-center justify-center transition-all duration-200 shadow-sm"
                        >
                          Start application
                        </Link>
                        <Link
                          href="/drive-how-driving-works"
                          className="text-sm font-semibold font-sans text-[#2457FF] underline hover:text-blue-700 transition-colors"
                        >
                          How this works
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Resume Application Subtext with Info Icon */}
                  <div className="flex items-center gap-2 pt-1 text-sm font-sans">
                    <Info className="w-4 h-4 text-[#2457FF] shrink-0" />
                    <span className="text-neutral-600">
                      Already started an application?{" "}
                      <Link
                        href="/drive-application"
                        className="text-[#2457FF] font-semibold underline hover:text-blue-700 transition-colors"
                      >
                        Resume your application
                      </Link>
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ================= 3. DENVER SECTION (WARM PEACH CARD) ================= */}
        <section id="market-denver" className="w-full py-12 sm:py-16 bg-white border-b border-neutral-100">
          <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-8">
            <ScrollReveal className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl font-semibold font-heading text-[#12131C] leading-tight">
                Options in Denver
              </h2>

              {/* Location Pill */}
              <div className="inline-flex items-center gap-2.5 pl-4 pr-2 py-1.5 bg-neutral-100 rounded-full border border-neutral-200 self-start sm:self-auto">
                <MapPin className="w-4 h-4 text-[#2457FF]" />
                <span className="text-sm font-semibold font-sans text-[#12131C]">
                  Denver, United States
                </span>
                <button
                  type="button"
                  onClick={handleEditMarket}
                  className="px-3.5 py-1.5 bg-white hover:bg-neutral-50 rounded-full border border-neutral-200 text-xs font-semibold font-sans text-[#2457FF] transition-colors"
                >
                  Edit market
                </button>
              </div>
            </ScrollReveal>

            {/* Empty State Banner (Warm Peach Background as per Figma) */}
            <ScrollReveal delay={0.1}>
              <div className="w-full p-6 sm:p-8 bg-[#FFF9F6] rounded-[20px] border border-[#FDDAC2] flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 shadow-sm">
                <div className="space-y-2 max-w-2xl">
                  <h3 className="text-xl sm:text-2xl font-semibold font-heading text-[#12131C] leading-snug">
                    No vehicle-access option is published for Denver yet
                  </h3>
                  <p className="text-base font-normal font-sans text-neutral-600 leading-relaxed">
                    There isn&apos;t currently a published way to drive here without your own vehicle. You can check another market or read about what a vehicle needs.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0 w-full lg:w-auto">
                  <button
                    type="button"
                    onClick={handleEditMarket}
                    className="h-12 px-6 bg-[#2457FF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-full text-base font-semibold font-sans inline-flex items-center justify-center transition-all duration-200 shadow-sm"
                  >
                    Change market
                  </button>
                  <Link
                    href="/vehicle-requirements"
                    className="h-12 px-6 bg-white hover:bg-neutral-50 active:bg-neutral-100 text-[#12131C] rounded-full border border-neutral-300 text-base font-semibold font-sans inline-flex items-center justify-center transition-all duration-200 shadow-sm"
                  >
                    Back to Vehicle Requirements
                  </Link>
                  <Link
                    href="/drive-how-driving-works"
                    className="h-12 px-6 bg-white hover:bg-neutral-50 active:bg-neutral-100 text-[#12131C] rounded-full border border-neutral-300 text-base font-semibold font-sans inline-flex items-center justify-center transition-all duration-200 shadow-sm"
                  >
                    About driving with Zoiko
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ================= 4. OPTIONS FOR YOUR LOCATION (UNSERVED STATE) ================= */}
        <section id="market-location" className="w-full py-12 sm:py-16 bg-white">
          <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-8">
            <ScrollReveal>
              <h2 className="text-3xl sm:text-4xl font-semibold font-heading text-[#12131C] leading-tight">
                Options for your location
              </h2>
            </ScrollReveal>

            {/* Unserved State Card */}
            <ScrollReveal delay={0.1}>
              <div className="w-full p-6 sm:p-8 bg-neutral-50 rounded-[20px] border border-neutral-200 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 shadow-sm">
                <div className="space-y-2 max-w-2xl">
                  <h3 className="text-xl sm:text-2xl font-semibold font-heading text-[#12131C] leading-snug">
                    We don’t publish driving options for your location yet
                  </h3>
                  <p className="text-base font-normal font-sans text-neutral-600 leading-relaxed">
                    Zoiko Rides only shows driving paths for supported markets. See where we operate today.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0 w-full lg:w-auto">
                  <Link
                    href="/locations"
                    className="h-12 px-6 bg-[#2457FF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-full text-base font-semibold font-sans inline-flex items-center justify-center transition-all duration-200 shadow-sm"
                  >
                    See our locations
                  </Link>
                  <button
                    type="button"
                    onClick={handleEditMarket}
                    className="h-12 px-6 bg-white hover:bg-neutral-50 active:bg-neutral-100 text-[#12131C] rounded-full border border-neutral-300 text-base font-semibold font-sans inline-flex items-center justify-center transition-all duration-200 shadow-sm"
                  >
                    Change market
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </div>

      <FutureProgramNotificationModal
        isOpen={isNotifyOpen}
        onClose={() => setIsNotifyOpen(false)}
        defaultMarket={notifyMarket}
      />
    </>
  );
}
