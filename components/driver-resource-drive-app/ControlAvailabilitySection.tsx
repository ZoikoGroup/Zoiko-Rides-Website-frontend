"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function ControlAvailabilitySection() {
  return (
    <section className="bg-white py-16 sm:py-24 overflow-hidden border-b border-stone-200/60">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Left Image */}
          <ScrollReveal delay={0.1} className="flex-1 flex justify-center lg:justify-start w-full">
            <div className="relative w-full max-w-[556px] aspect-[556/400] rounded-2xl overflow-hidden shadow-[0px_15px_40px_0px_rgba(0,0,0,0.10)] bg-slate-50">
              <Image
                src="/images/driver-resource-driver-app/Managing availability.png"
                alt="Managing driver availability and ride offers"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 556px"
              />
            </div>
          </ScrollReveal>

          {/* Right Text */}
          <ScrollReveal className="flex-1 flex flex-col justify-start items-start gap-6">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-900 leading-tight sm:leading-[48px]">
              Control availability and review ride offers
            </h2>

            <div className="flex flex-col gap-4 text-slate-600 text-base font-normal font-sans leading-relaxed">
              <p>
                The Driver app supports online/offline availability with location consent and
                state. Live availability is source-controlled; location must be current for
                operational safety and accuracy.
              </p>

              <p>
                Eligible ride offers can present the earning basis, expiry and required trip
                constraints where lawful. Offer content varies by your market policy.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
