"use client";

import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const REQUIREMENTS = [
  "Identity verification",
  "Driver documents",
  "Vehicle verification",
  "Market & policy readiness",
];

export function GetReadyBeforeOnlineSection() {
  return (
    <section className="bg-white py-16 sm:py-24 overflow-hidden border-b border-stone-200/60">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Left Text */}
          <ScrollReveal className="flex-1 flex flex-col justify-start items-start gap-6">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-900 leading-tight sm:leading-[48px]">
              Get ready before you go online
            </h2>

            <p className="text-slate-600 text-base font-normal font-sans leading-relaxed max-w-xl">
              Driver readiness combines identity verification, driver credentials, vehicle
              eligibility, applicable market policy and any active restrictions. The app
              presents this readiness but does not make legal requirements optional.
            </p>

            {/* Checklist */}
            <div className="flex flex-col gap-3 py-2 w-full">
              {REQUIREMENTS.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="size-5  text-blue-600 flex items-center justify-center shrink-0">
                    <Check className="size-3.5 stroke-[2.5]" />
                  </div>
                  <span className="text-zinc-800 text-base font-medium font-sans">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="#download-driver-app"
              className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-lg font-semibold font-sans text-base transition-colors shadow-sm"
            >
              Get the Driver app
            </Link>
          </ScrollReveal>

          {/* Right Image */}
          <ScrollReveal delay={0.1} className="flex-1 flex justify-center lg:justify-end w-full">
            <div className="relative w-full max-w-[556px] aspect-[556/400] rounded-2xl overflow-hidden shadow-[0px_15px_40px_0px_rgba(0,0,0,0.10)] bg-slate-50">
              <Image
                src="/images/driver-resource-driver-app/Completing driver requirements.png"
                alt="Completing driver requirements"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 556px"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
