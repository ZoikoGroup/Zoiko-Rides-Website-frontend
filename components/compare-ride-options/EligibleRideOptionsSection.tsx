"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface RideOption {
  id: string;
  name: string;
  price: string;
  eta: string;
  image: string;
  badges: { text: string; color: string }[];
  specs: { label: string; value: string; isBold?: boolean }[];
}

const RIDE_OPTIONS: RideOption[] = [
  {
    id: "standard",
    name: "Standard",
    price: "$18.40",
    eta: "Pickup in approx. 4 min",
    image: "/images/compare-ride-options/Standard sedan.png",
    badges: [
      { text: "Selected", color: "bg-emerald-50 text-blue-600" },
      { text: "4 seats", color: "bg-gray-200 text-zinc-500" },
    ],
    specs: [
      { label: "Capacity", value: "4 passengers", isBold: true },
      { label: "Luggage", value: "2 bags", isBold: true },
      { label: "Assistance match", value: "Not applicable" },
    ],
  },
  {
    id: "comfort",
    name: "Comfort",
    price: "$24.10",
    eta: "Pickup in approx. 6 min",
    image: "/images/compare-ride-options/Comfort vehicle interior.png",
    badges: [{ text: "4 seats", color: "bg-gray-200 text-zinc-500" }],
    specs: [
      { label: "Capacity", value: "4 passengers", isBold: true },
      { label: "Luggage", value: "2 bags", isBold: true },
      { label: "Assistance match", value: "Not applicable" },
    ],
  },
  {
    id: "accessible",
    name: "Accessible",
    price: "Check in booking flow",
    eta: "ETA: not available right now",
    image: "/images/compare-ride-options/image 11.png",
    badges: [{ text: "Assistance match", color: "bg-green-100 text-emerald-600" }],
    specs: [
      { label: "Capacity", value: "4 passengers", isBold: true },
      { label: "Ramp / lift", value: "Confirmed", isBold: true },
      { label: "Assistance match", value: "Matched", isBold: true },
    ],
  },
];

export function EligibleRideOptionsSection() {
  const [selectedId, setSelectedId] = useState<string>("standard");

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-8">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col gap-2">
          <div className="text-zinc-500 text-xs font-semibold font-heading tracking-tight uppercase">
            CURRENTLY ELIGIBLE FOR THIS TRIP
          </div>
          <h2 className="text-zinc-900 text-3xl sm:text-4xl font-bold font-heading leading-tight">
            3 ride options are currently available
          </h2>
          <p className="text-zinc-600 text-sm font-normal font-sans">
            Compare product, timing, price and capability fit — all current for this trip.
          </p>
        </ScrollReveal>

        {/* 3 Ride Options Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RIDE_OPTIONS.map((option, idx) => {
            const isSelected = selectedId === option.id;

            return (
              <ScrollReveal key={option.id} delay={idx * 0.08} className="h-full">
                <div
                  className={`h-full bg-white rounded-[20px] overflow-hidden flex flex-col justify-between transition-all duration-200 ${
                    isSelected
                      ? "outline outline-1 outline-blue-600 shadow-[0px_20px_50px_-30px_rgba(36,87,255,0.35)]"
                      : "outline outline-1 outline-stone-200 hover:shadow-md"
                  }`}
                >
                  {/* Vehicle Image */}
                  <div className="relative w-full h-48 bg-slate-100 overflow-hidden">
                    <Image
                      src={option.image}
                      alt={option.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 380px"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 gap-4">
                    <div className="flex flex-col gap-3">
                      {/* Badges */}
                      <div className="flex flex-wrap items-center gap-1.5 min-h-7">
                        {option.badges.map((b) => (
                          <span
                            key={b.text}
                            className={`px-3.5 py-1 rounded-full text-xs font-bold font-sans ${b.color}`}
                          >
                            {b.text}
                          </span>
                        ))}
                      </div>

                      {/* Title */}
                      <h3 className="text-zinc-900 text-base font-bold font-heading">
                        {option.name}
                      </h3>

                      {/* Price */}
                      <div>
                        {option.price.startsWith("$") ? (
                          <div className="text-zinc-900 text-2xl font-bold font-heading">
                            {option.price}
                          </div>
                        ) : (
                          <div className="text-zinc-500 text-sm font-semibold font-heading">
                            {option.price}
                          </div>
                        )}
                      </div>

                      {/* ETA */}
                      <div className="text-zinc-500 text-xs font-normal font-sans">
                        {option.eta}
                      </div>

                      {/* Specs List */}
                      <div className="pt-2 flex flex-col divide-y divide-stone-200 border-t border-stone-200">
                        {option.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="py-2 flex justify-between items-center text-xs font-sans"
                          >
                            <span className="text-zinc-500 font-normal">{spec.label}</span>
                            <span
                              className={`${
                                spec.isBold
                                  ? "text-zinc-900 font-medium font-heading"
                                  : "text-zinc-500 font-normal"
                              }`}
                            >
                              {spec.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-2 flex items-center gap-2">
                      <button
                        type="button"
                        className="flex-1 py-2.5 px-3.5 rounded-full outline outline-1 outline-offset-[-1px] outline-zinc-900 text-zinc-900 text-sm font-bold font-sans text-center hover:bg-zinc-50 transition-colors"
                      >
                        Details
                      </button>

                      {isSelected ? (
                        <button
                          type="button"
                          onClick={() => setSelectedId(option.id)}
                          className="flex-1 py-2.5 px-3.5 bg-blue-600 text-white rounded-full text-sm font-bold font-sans text-center shadow-xs"
                        >
                          Selected
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedId(option.id)}
                          className="flex-1 py-2.5 px-3.5 rounded-full outline outline-1 outline-offset-[-1px] outline-zinc-900 text-zinc-900 text-sm font-bold font-sans text-center hover:bg-zinc-50 transition-colors"
                        >
                          Select
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
