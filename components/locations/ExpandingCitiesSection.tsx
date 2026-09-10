"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const EXPANDING_CITIES = [
  {
    name: "Ahmedabad",
    state: "Gujarat",
    image: "/images/locations/Background (26).png",
  },
  {
    name: "Jaipur",
    state: "Rajasthan",
    image: "/images/locations/Background (27).png",
  },
  {
    name: "Kolkata",
    state: "West Bengal",
    image: "/images/locations/Background (28).png",
  },
  {
    name: "Lucknow",
    state: "Uttar Pradesh",
    image: "/images/locations/Background (29).png",
  },
];

export function ExpandingCitiesSection() {
  const [notifiedCities, setNotifiedCities] = useState<string[]>([]);

  const handleNotify = (cityName: string) => {
    setNotifiedCities((prev) =>
      prev.includes(cityName)
        ? prev.filter((c) => c !== cityName)
        : [...prev, cityName]
    );
  };

  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Heading - Left aligned */}
          <div className="mb-8">
            <h2 className="text-4xl font-bold tracking-tight text-[#0B1528] font-sans leading-10">
              Expanding to more cities
            </h2>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-center items-start">
            {EXPANDING_CITIES.map((city) => {
              const isNotified = notifiedCities.includes(city.name);
              return (
                <div
                  key={city.name}
                  className="w-full bg-[#F7F8F9] rounded-[20px] outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] p-6 flex flex-col justify-start items-center gap-3 overflow-hidden shadow-xs hover:shadow-md transition-shadow duration-200"
                >
                  {/* Image */}
                  <div className="relative w-full h-36 rounded-2xl overflow-hidden bg-slate-200">
                    <Image
                      src={city.image}
                      alt={`${city.name}, ${city.state}`}
                      fill
                      className="object-cover object-center rounded-2xl"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>

                  {/* Title & State */}
                  <div className="pt-1 flex flex-col justify-start items-center">
                    <h3 className="text-center text-[#0B1528] text-base font-semibold font-sans leading-6">
                      {city.name}
                    </h3>
                    <p className="text-center text-[#64748B] text-xs font-normal font-sans leading-4 mt-0.5">
                      {city.state}
                    </p>
                  </div>

                  {/* Badges & Button */}
                  <div className="mt-2 flex items-center justify-center gap-3 w-full pt-1">
                    <div className="px-3 py-1.5 bg-[#FF6B00] rounded-lg flex justify-center items-center shadow-xs">
                      <span className="text-center text-white text-xs font-semibold font-sans leading-4">
                        Coming Soon
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleNotify(city.name)}
                      className={`px-4 py-2 rounded-lg outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] text-xs font-bold font-sans transition-all duration-150 cursor-pointer ${
                        isNotified
                          ? "bg-emerald-50 text-emerald-700 outline-emerald-300"
                          : "bg-white text-[#245DFF] hover:bg-slate-50"
                      }`}
                    >
                      {isNotified ? "Subscribed" : "Notify Me"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
