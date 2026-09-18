"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function ChooseDriverPathwaySection() {
  return (
    <section className="bg-[#f8f9fa] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-2">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 font-['Space_Grotesk'] sm:text-4xl leading-[64px]">
              Choose Your Driver Pathway
            </h2>
            <p className="text-base text-stone-500 font-['Inter'] leading-6">
              Depending on your market, you may have options for how you drive with us.
            </p>
          </div>
        </ScrollReveal>

        {/* 2 Pathway Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Independent Driver */}
          <ScrollReveal delay={0.08}>
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-xl bg-white outline outline-2 outline-offset-[-2px] outline-zinc-300 shadow-sm transition-all hover:shadow-md">
              <div className="p-8 pb-0">
                <div className="relative h-52 w-full overflow-hidden rounded-lg">
                  <Image
                    src="/images/where-we-ride-drive-locally/Rectangle 22.png"
                    alt="Independent Driver"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="pt-6 pb-6 flex flex-col gap-3.5">
                  <h3 className="text-xl font-bold text-gray-900 font-['Space_Grotesk'] leading-6">
                    Independent Driver
                  </h3>
                  <p className="text-sm leading-6 text-stone-500 font-['Inter']">
                    Apply and drive directly as an independent driver. Own your schedule and manage everything from your device. This is available in most markets.
                  </p>
                </div>
              </div>
              <div className="p-8 pt-0">
                <Link
                  href="/drive-application"
                  className="inline-flex w-full items-center justify-center rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-500 transition-colors font-['Inter']"
                >
                  Apply as Independent Driver
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Fleet Partner */}
          <ScrollReveal delay={0.16}>
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-xl bg-white outline outline-2 outline-offset-[-2px] outline-zinc-300 shadow-sm transition-all hover:shadow-md">
              <div className="p-8 pb-0">
                <div className="relative h-52 w-full overflow-hidden rounded-lg">
                  <Image
                    src="/images/where-we-ride-drive-locally/Rectangle 22 (1).png"
                    alt="Fleet Partner"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="pt-6 pb-6 flex flex-col gap-3.5">
                  <h3 className="text-xl font-bold text-gray-900 font-['Space_Grotesk'] leading-6">
                    Fleet Partner
                  </h3>
                  <p className="text-sm leading-6 text-stone-500 font-['Inter']">
                    Partner with an approved fleet operator. Fleet provides vehicle management, insurance, and support services for drivers in their network.
                  </p>
                </div>
              </div>
              <div className="p-8 pt-0">
                <Link
                  href="/fleet-enquiries"
                  className="inline-flex w-full items-center justify-center rounded-xl bg-orange-500 py-3 text-sm font-bold text-white shadow-sm hover:bg-orange-400 transition-colors font-['Inter']"
                >
                  Explore Fleet Options
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Availability Banner */}
        <ScrollReveal delay={0.24}>
          <div className="mt-10 rounded-xl bg-indigo-600/5 p-8 border-l-4 border-indigo-600 max-w-5xl mx-auto">
            <p className="text-sm leading-6 font-['Inter']">
              <span className="font-bold text-stone-600">Availability varies by location:</span>{" "}
              <span className="text-stone-500">
                Not all pathways are available in every market. During the market check above, you&apos;ll see which options are available in your area. If only one pathway is open, you&apos;ll be directed to that process.
              </span>
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
