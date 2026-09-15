"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function UnderstandEarningsSection() {
  return (
    <section className="bg-white py-16 sm:py-24 overflow-hidden border-b border-stone-200/60">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Left Text */}
          <ScrollReveal className="flex-1 flex flex-col justify-start items-start gap-6">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-900 leading-tight sm:leading-[48px]">
              Understand earnings and<br className="hidden sm:inline" /> payout status
            </h2>

            <div className="flex flex-col gap-4 text-slate-600 text-base font-normal font-sans leading-relaxed">
              <p>
                Driver compensation is calculated directly under governed earnings rules. You
                can see categories such as base compensation, time/distance, waiting, and
                scheduled/accessibility premiums where they apply to you.
              </p>

              <p>
                After trip finalization, the Driver Earnings &amp; Fare Breakdown surface shows
                the exact earnings basis for each trip. Statements and payout status are
                ledger-derived for complete transparency.
              </p>
            </div>

            <Link
              href="/earnings-and-payments"
              className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 font-semibold font-sans text-base pt-2 group"
            >
              <span>Explore Earnings &amp; payments</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </ScrollReveal>

          {/* Right Image */}
          <ScrollReveal delay={0.1} className="flex-1 flex justify-center lg:justify-end w-full">
            <div className="relative w-full max-w-[556px] aspect-[556/400] rounded-2xl overflow-hidden shadow-[0px_15px_40px_0px_rgba(0,0,0,0.10)] bg-slate-50">
              <Image
                src="/images/driver-resource-driver-app/Overlay+Shadow.png"
                alt="Driver Earnings & Payout Interface"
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
