"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function BusinessTravelCitySection() {
  return (
    <section className="py-20 bg-[#F7F8F9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            {/* Left Column: Text & Button */}
            <div className="lg:col-span-6 flex flex-col justify-start items-start gap-4">
              <h2 className="text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-[49.41px]">
                Business travel available<br/> across supported cities
              </h2>

              <p className="pb-2 text-sm font-normal text-[#64748B] font-sans leading-6">
                Manage corporate travel with Zoiko Business. Centralized booking, unified billing,
                <br className="hidden sm:inline" />
                and comprehensive reporting for enterprise teams across all our service cities.
              </p>

              <div>
                <Link
                  href="/business-overview"
                  className="px-8 py-3.5 bg-[#245DFF] hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-bold font-sans rounded-xl inline-flex justify-center items-center transition-colors shadow-xs"
                >
                  Explore Zoiko Business
                </Link>
              </div>
            </div>

            {/* Right Column: Image */}
            <div className="lg:col-span-6">
              <div className="relative h-96 sm:h-[450px] w-full rounded-[20px] overflow-hidden">
                <Image
                  src="/images/locations/Background (25).png"
                  alt="Zoiko Business Travel"
                  fill
                  className="object-cover object-center rounded-[20px]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
