"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const DESTINATIONS = [
  {
    title: "Airport Pickup",
    descriptionLine1: "Reliable airport arrival rides with real-",
    descriptionLine2: "time flight tracking",
    image: "/images/locations/Background (17).png",
    href: "/airport-rides",
  },
  {
    title: "Airport Drop",
    descriptionLine1: "Schedule departures and fly without",
    descriptionLine2: "worrying about parking",
    image: "/images/locations/Background (18).png",
    href: "/airport-rides",
  },
  {
    title: "Railway Station Pickup",
    descriptionLine1: "Connect to trains from your",
    descriptionLine2: "neighborhood",
    image: "/images/locations/Background (19).png",
    href: "#railway-pickup",
  },
  {
    title: "Bus Terminal Pickup",
    descriptionLine1: "Easy access to intercity bus services",
    descriptionLine2: "",
    image: "/images/locations/Background (20).png",
    href: "#bus-pickup",
  },
];

export function AirportsDestinationsSection() {
  return (
    <section className="py-20 bg-[#0B1528] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Heading - Left aligned */}
          <div className="mb-8">
            <h2 className="text-4xl font-bold tracking-tight text-white font-sans leading-10">
              Travel to airports and major destinations
            </h2>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-center items-start">
            {DESTINATIONS.map((dest) => (
              <div
                key={dest.title}
                className="w-full bg-[#245DFF]/15 rounded-[20px] outline outline-1 outline-offset-[-1px] outline-[#245DFF]/30 flex flex-col justify-start items-start overflow-hidden shadow-xs hover:shadow-md transition-shadow duration-200"
              >
                {/* Image */}
                <div className="relative h-40 w-full overflow-hidden bg-slate-800">
                  <Image
                    src={dest.image}
                    alt={dest.title}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>

                {/* Content */}
                <div className="w-full px-5 py-5 flex flex-col justify-start items-start gap-2">
                  <h3 className="text-base font-semibold text-white font-sans leading-6">
                    {dest.title}
                  </h3>

                  <div className="pb-3 text-xs font-normal text-white/80 font-sans leading-4 min-h-[36px]">
                    {dest.descriptionLine1}
                    {dest.descriptionLine2 && <br />}
                    {dest.descriptionLine2}
                  </div>

                  <Link
                    href={dest.href}
                    className="text-xs font-semibold text-[#93C5FD] font-sans leading-4 hover:underline"
                  >
                    Learn More →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
