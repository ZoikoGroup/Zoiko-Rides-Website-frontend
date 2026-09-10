"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function OperatesMapSection() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Heading - Left aligned */}
          <div className="mb-8">
            <h2 className="text-4xl font-bold tracking-tight text-[#0B1528] font-sans leading-10">
              See where Zoiko operates
            </h2>
          </div>

          {/* Map & Legend */}
          <div className="flex flex-col justify-start items-start gap-4">
            <div className="relative w-full h-[320px] sm:h-[420px] lg:h-[500px]  overflow-hidden ">
              <Image
                src="/images/locations/Background+Border.png"
                alt="Map showing where Zoiko operates"
                fill
                className="object-contain object-center"
                sizes="(max-width: 1280px) 100vw, 1160px"
              />
            </div>

            {/* Legend - Centered */}
            <div className="w-full pt-2 flex justify-center items-center gap-10">
              <div className="flex items-center gap-2">
                <div className="size-3 bg-[#245DFF] rounded-md shrink-0" />
                <span className="text-[#0B1528] text-xs font-normal font-sans leading-5">
                  Current Service Cities
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="size-3 bg-[#E5E7EB] rounded-md shrink-0" />
                <span className="text-[#0B1528] text-xs font-normal font-sans leading-5">
                  Coming Soon Cities
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
