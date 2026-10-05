"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, CheckCircle2, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const ALTERNATIVE_OPTIONS = [
  {
    id: "option-1",
    badge: "Closest match",
    badgeColor: "bg-blue-50 text-[#2457FF] border-blue-200",
    title: "XL",
    subtitle: "Same ride type, later pickup",
    image: "/images/airport-alternatives/XL SUV.png",
    pickupTime: "06:05",
    pickupDiff: "25 min later",
    pickupDiffColor: "text-amber-600",
    features: ["4 people, 5 bags", "Step-free entry"],
    priceText: "Fresh quote at review",
    btnLabel: "Choose XL at 06:05",
  },
  {
    id: "option-2",
    badge: "Different ride type",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
    title: "Premium XL",
    subtitle: "Your original pickup time",
    image: "/images/airport-alternatives/Premium vehicle.png",
    pickupTime: "05:40",
    pickupDiff: "As requested",
    pickupDiffColor: "text-emerald-600",
    features: ["4 people, 5 bags", "Step-free entry"],
    priceText: "Fresh quote at review",
    btnLabel: "Choose Premium XL",
  },
  {
    id: "option-3",
    badge: "Earlier pickup",
    badgeColor: "bg-neutral-100 text-neutral-700 border-neutral-200",
    title: "XL",
    subtitle: "Same ride type, earlier pickup",
    image: "/images/airport-alternatives/XL SUV.png",
    pickupTime: "05:15",
    pickupDiff: "25 min earlier",
    pickupDiffColor: "text-amber-600",
    features: ["4 people, 5 bags", "Step-free entry"],
    priceText: "Fresh quote at review",
    btnLabel: "Choose XL at 05:15",
  },
];

export function MatchingOptionsSection() {
  const [selectedOption, setSelectedOption] = useState<string>("option-1");

  return (
    <section id="options-match" className="w-full bg-[#F5F4F1] py-16 sm:py-20 lg:py-24 scroll-mt-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-32">
        <ScrollReveal className="flex flex-col items-start gap-4 max-w-[720px]">
          <h2 className="text-3xl sm:text-4xl font-semibold font-heading text-[#12131C] leading-tight tracking-tight">
            Options that match your requirements
          </h2>
          <p className="text-base font-normal font-sans text-neutral-600 leading-relaxed">
            Every option keeps your must-haves. We point out anything that differs from your request.
          </p>
        </ScrollReveal>

        {/* Live Status Pill */}
        <div className="pt-6">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-neutral-200 shadow-2xs text-xs sm:text-sm text-neutral-600">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Checked 1 minute ago</span>
          </div>
        </div>

        {/* Options Cards List */}
        <div className="flex flex-col gap-4 pt-6">
          {ALTERNATIVE_OPTIONS.map((option, index) => {
            const isSelected = selectedOption === option.id;

            return (
              <ScrollReveal key={option.id} delay={index * 0.08} className="w-full">
                <div
                  onClick={() => setSelectedOption(option.id)}
                  className={`w-full bg-white rounded-2xl p-5 sm:p-6 transition-all duration-200 border cursor-pointer shadow-xs hover:shadow-md flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 ${
                    isSelected
                      ? "border-[#2457FF] ring-2 ring-[#2457FF]/15"
                      : "border-neutral-200/90 hover:border-neutral-300"
                  }`}
                >
                  {/* Left: Vehicle Image & Meta */}
                  <div className="flex items-center gap-4 sm:gap-6 shrink-0">
                    <div className="relative w-36 h-24 sm:w-44 sm:h-28 rounded-xl overflow-hidden bg-neutral-100 border border-neutral-200/60 shrink-0">
                      <Image
                        src={option.image}
                        alt={option.title}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <span
                        className={`inline-block w-fit px-2.5 py-0.5 rounded-full text-xs font-semibold border ${option.badgeColor}`}
                      >
                        {option.badge}
                      </span>
                      <h3 className="text-xl font-bold font-heading text-neutral-900">
                        {option.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-500 font-sans">
                        {option.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Middle Column 1: Pickup Time */}
                  <div className="flex flex-col gap-0.5 min-w-[130px]">
                    <span className="text-xs text-neutral-400 font-sans uppercase tracking-wider">
                      Pickup
                    </span>
                    <strong className="text-base sm:text-lg font-bold font-sans text-neutral-900">
                      {option.pickupTime}
                    </strong>
                    <span className={`text-xs font-medium font-sans ${option.pickupDiffColor}`}>
                      {option.pickupDiff}
                    </span>
                  </div>

                  {/* Middle Column 2: Locked Features */}
                  <div className="flex flex-col gap-1.5 min-w-[160px]">
                    {option.features.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-center gap-2 text-xs sm:text-sm text-neutral-700 font-sans"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Price Column */}
                  <div className="flex flex-col gap-0.5 min-w-[120px]">
                    <span className="text-xs text-neutral-400 font-sans uppercase tracking-wider">
                      Price
                    </span>
                    <strong className="text-sm sm:text-base font-semibold font-sans text-neutral-900 leading-snug">
                      Fresh quote <br className="hidden sm:inline" />
                      at review
                    </strong>
                  </div>

                  {/* Right Button */}
                  <div className="w-full lg:w-auto shrink-0 flex justify-end">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedOption(option.id);
                      }}
                      className={`w-full lg:w-auto px-5 py-3 rounded-full text-sm font-semibold font-sans transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? "bg-[#2457FF] text-white shadow-sm hover:bg-blue-600"
                          : "bg-white text-neutral-800 border border-neutral-300 hover:bg-neutral-50"
                      }`}
                    >
                      {option.btnLabel}
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Informational Luggage Note */}
        <p className="pt-4 text-xs sm:text-sm text-neutral-500 font-sans">
          One option was left out because it couldn&apos;t fit your luggage.
        </p>

        {/* Bottom Banner Bar */}
        <ScrollReveal delay={0.25} className="w-full pt-4">
          <div className="w-full bg-[#0A1224] rounded-2xl p-5 sm:p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl border border-slate-800">
            <p className="text-sm sm:text-base font-normal font-sans text-neutral-200 text-center sm:text-left">
              Choose an option to continue. You&apos;ll review the quote before anything is confirmed.
            </p>

            <Link
              href="#booking-steps"
              className="h-12 px-7 bg-gray-600  text-black/65 rounded-full text-sm sm:text-base font-semibold font-sans inline-flex items-center justify-center shrink-0 transition-all duration-200 gap-2"
            >
              Continue with this option
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
