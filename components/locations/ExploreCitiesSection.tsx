"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface CityCardProps {
  name: string;
  state: string;
  image: string;
  badge: string;
  href: string;
}

const CITIES: CityCardProps[] = [
  {
    name: "Bengaluru",
    state: "Karnataka",
    image: "/images/locations/Background (7).png",
    badge: "Ride Available",
    href: "#city-bengaluru",
  },
  {
    name: "Hyderabad",
    state: "Telangana",
    image: "/images/locations/Background (8).png",
    badge: "Ride Available",
    href: "#city-hyderabad",
  },
  {
    name: "Pune",
    state: "Maharashtra",
    image: "/images/locations/Background (9).png",
    badge: "Ride Available",
    href: "#city-pune",
  },
  {
    name: "Mumbai",
    state: "Maharashtra",
    image: "/images/locations/Background (10).png",
    badge: "Ride Available",
    href: "#city-mumbai",
  },
  {
    name: "Delhi NCR",
    state: "Delhi",
    image: "/images/locations/Background (11).png",
    badge: "Ride Available",
    href: "#city-delhi",
  },
  {
    name: "Chennai",
    state: "Tamil Nadu",
    image: "/images/locations/Background (12).png",
    badge: "Ride Available",
    href: "#city-chennai",
  },
];

export function ExploreCitiesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold tracking-tight text-[#0B1528] font-sans leading-10">
              Explore cities where Zoiko is available
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#64748B] font-sans">
              Browse locations by region and see which Zoiko services are available.
            </p>
          </div>

          {/* 6 City Cards Grid (3 Columns) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {CITIES.map((city) => (
              <div
                key={city.name}
                className="bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-shadow duration-200"
              >
                {/* Image Container */}
                <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={city.image}
                    alt={`${city.name}, ${city.state}`}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col justify-start items-start gap-2">
                  <h3 className="text-lg font-semibold text-[#0B1528] font-sans leading-7">
                    {city.name}
                  </h3>
                  <p className="text-xs font-normal text-[#64748B] font-sans leading-5 -mt-1">
                    {city.state}
                  </p>

                  <div className="mt-3 text-xs font-semibold text-[#245DFF] font-sans leading-4">
                    5 services available
                  </div>

                  <div className="mt-2 flex items-center justify-start gap-2 w-full pt-1">
                    <div className="px-3 py-1.5 bg-[#F7F8F9] rounded-lg outline outline-1 outline-offset-[-1px] outline-[#BFDBFE]">
                      <span className="text-xs font-semibold text-[#245DFF] font-sans leading-4">
                        {city.badge}
                      </span>
                    </div>

                    {/* <Link
                      href={city.href}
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
