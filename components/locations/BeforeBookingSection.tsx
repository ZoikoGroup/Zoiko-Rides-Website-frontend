"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const CHECKLIST_ITEMS = [
  {
    title: "Ride Options",
    description: "Standard, Comfort, XL, Premium available",
  },
  {
    title: "Airport Availability",
    description: "Scheduled airport transfers supported",
  },
  {
    title: "Scheduled Trips",
    description: "Book rides up to 30 days in advance",
  },
  {
    title: "Driver Availability",
    description: "We're actively recruiting in this city",
  },
  {
    title: "Business Travel Support",
    description: "Corporate account setup available",
  },
];

export function BeforeBookingSection() {
  return (
    <section className="py-20 bg-[#F7F8F9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            {/* Left Column: Image */}
            <div className="lg:col-span-6">
              <div className="relative h-96 sm:h-[450px] lg:h-[480px] w-full rounded-[20px] overflow-hidden">
                <Image
                  src="/images/locations/Background (16).png"
                  alt="City Skyline"
                  fill
                  className="object-cover object-center rounded-[20px]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>

            {/* Right Column: Title & 5 Cards */}
            <div className="lg:col-span-6 flex flex-col justify-start items-start gap-6">
              <div className="flex flex-col justify-start items-start gap-6 w-full">
                <h2 className="text-4xl font-bold tracking-tight text-[#0B1528] font-sans leading-10">
                  Everything you need before booking
                </h2>

                <div className="flex flex-col justify-start items-start gap-4 w-full">
                  {CHECKLIST_ITEMS.map((item) => (
                    <div
                      key={item.title}
                      className="w-full p-5 bg-white rounded-2xl outline outline-2 outline-offset-[-2px] outline-[#245DFF] flex justify-start items-start gap-4 shadow-xs"
                    >
                      {/* Blue square with white checkmark */}
                      <div className="size-6 bg-[#245DFF] rounded-xl flex justify-center items-center shrink-0">
                        <span className="text-center text-white text-sm font-bold font-sans leading-5">
                          ✓
                        </span>
                      </div>

                      <div className="flex-1 flex flex-col justify-start items-start gap-1">
                        <div className="text-sm font-semibold text-[#0B1528] font-sans leading-5">
                          {item.title}
                        </div>
                        <div className="text-xs font-normal text-[#64748B] font-sans leading-4">
                          {item.description}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Button */}
              <Link
                href="#cities-grid"
                className="px-8 pt-4 pb-3.5 bg-[#245DFF] hover:bg-blue-700 active:bg-blue-800 text-white rounded-xl text-sm font-bold font-sans inline-flex justify-center items-center transition-colors shadow-xs"
              >
                Explore This City
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
