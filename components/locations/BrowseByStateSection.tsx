"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface StateCity {
  name: string;
  state: string;
  image: string;
  servicesCount: string;
  badge: string;
}

const STATE_DATA: Record<string, StateCity[]> = {
  Maharashtra: [
    {
      name: "Mumbai",
      state: "Maharashtra",
      image: "/images/locations/Background (13).png",
      servicesCount: "5 services available",
      badge: "Ride Available",
    },
    {
      name: "Pune",
      state: "Maharashtra",
      image: "/images/locations/Background (9).png",
      servicesCount: "5 services available",
      badge: "Ride Available",
    },
    {
      name: "Nagpur",
      state: "Maharashtra",
      image: "/images/locations/Background (15).png",
      servicesCount: "5 services available",
      badge: "Ride Available",
    },
  ],
  Karnataka: [
    {
      name: "Bengaluru",
      state: "Karnataka",
      image: "/images/locations/Background (7).png",
      servicesCount: "5 services available",
      badge: "Ride Available",
    },
  ],
  Telangana: [
    {
      name: "Hyderabad",
      state: "Telangana",
      image: "/images/locations/Background (8).png",
      servicesCount: "5 services available",
      badge: "Ride Available",
    },
  ],
  "Tamil Nadu": [
    {
      name: "Chennai",
      state: "Tamil Nadu",
      image: "/images/locations/Background (12).png",
      servicesCount: "5 services available",
      badge: "Ride Available",
    },
  ],
  "Delhi NCR": [
    {
      name: "Delhi NCR",
      state: "Delhi",
      image: "/images/locations/Background (11).png",
      servicesCount: "5 services available",
      badge: "Ride Available",
    },
  ],
  Gujarat: [
    {
      name: "Ahmedabad",
      state: "Gujarat",
      image: "/images/locations/Background (26).png",
      servicesCount: "Coming Soon",
      badge: "Coming Soon",
    },
  ],
  Rajasthan: [
    {
      name: "Jaipur",
      state: "Rajasthan",
      image: "/images/locations/Background (27).png",
      servicesCount: "Coming Soon",
      badge: "Coming Soon",
    },
  ],
  "West Bengal": [
    {
      name: "Kolkata",
      state: "West Bengal",
      image: "/images/locations/Background (28).png",
      servicesCount: "Coming Soon",
      badge: "Coming Soon",
    },
  ],
};

const STATES = [
  "Maharashtra",
  "Karnataka",
  "Telangana",
  "Tamil Nadu",
  "Delhi NCR",
  "Gujarat",
  "Rajasthan",
  "West Bengal",
];

export function BrowseByStateSection() {
  const [selectedState, setSelectedState] = useState("Maharashtra");
  const currentCities = STATE_DATA[selectedState] || [];

  return (
    <section className="py-20 bg-[#F7F8F9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Heading - Left aligned */}
          <div className="mb-8">
            <h2 className="text-4xl font-bold tracking-tight text-[#0B1528] font-sans leading-10">
              Browse by state
            </h2>
          </div>

          {/* State Filter Pills - Left aligned */}
          <div className="flex flex-wrap items-center justify-start gap-3 mb-8">
            {STATES.map((state) => {
              const isActive = selectedState === state;
              return (
                <button
                  key={state}
                  type="button"
                  onClick={() => setSelectedState(state)}
                  className={`px-5 py-2.5 rounded-[999px] text-xs font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#245DFF] text-white shadow-xs outline outline-1 outline-offset-[-1px] outline-[#245DFF]"
                      : "bg-white text-[#245DFF] outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] hover:bg-slate-50"
                  }`}
                >
                  {state}
                </button>
              );
            })}
          </div>

          {/* City Cards - 3 columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {currentCities.map((city) => (
              <div
                key={city.name}
                className="bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-shadow duration-200"
              >
                {/* Image */}
                <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={city.image}
                    alt={`${city.name}, ${city.state}`}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>

                {/* Card Content with exact Figma spacing */}
                <div className="p-6 flex flex-col justify-start items-start gap-2">
                  <h3 className="text-lg font-semibold text-[#0B1528] font-sans leading-7">
                    {city.name}
                  </h3>
                  <p className="text-xs font-normal text-[#64748B] font-sans leading-5 -mt-1">
                    {city.state}
                  </p>

                  <div className="mt-3 text-xs font-semibold text-[#245DFF] font-sans leading-4">
                    {city.servicesCount}
                  </div>

                  <div className="mt-2 flex items-center justify-between w-full pt-1">
                    <div className="px-3 py-1.5 bg-[#F7F8F9] rounded-lg outline outline-1 outline-offset-[-1px] outline-[#BFDBFE]">
                      <span className="text-xs font-semibold text-[#245DFF] font-sans leading-4">
                        {city.badge}
                      </span>
                    </div>

                    {/* <Link
                      href={`#city-${city.name.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-xs font-semibold text-[#245DFF] font-sans leading-5 hover:underline"
                    >
                      Learn More →
                    </Link> */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
