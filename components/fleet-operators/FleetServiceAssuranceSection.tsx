"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function FleetServiceAssuranceSection() {
  return (
    <section className="bg-white py-16 sm:py-20 overflow-hidden border-t border-[#F1F5F9]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-start"> 
          
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-6 flex flex-col justify-start items-start gap-8"> 
              <ScrollReveal>
                <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] leading-tight">
                  Service assurance
                </h2>
              </ScrollReveal>
              
              <ScrollReveal>
                <p className="text-base sm:text-lg font-normal text-[#64748B] font-sans leading-relaxed">
                  Fleet capacity commitments inform Zoiko Rides service assurance planning. Committed capacity helps protect scheduled customer promises. No guaranteed allocation or revenue is derived from capacity commitments.
                </p>
              </ScrollReveal>
            </div>

            {/* Right Image Column */}
            <div className="lg:col-span-6 flex justify-center">
              <ScrollReveal delay={0.15} className="w-full">
                <div className="relative aspect-[588/320] w-full rounded-3xl overflow-hidden shadow-sm border border-[#E2E8F0]">
                  <Image
                    src="/images/fleet-operators/Background (1).png"
                    alt="Service assurance and vehicle quality inspection"
                    fill
                    className="object-cover"
                  />
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}