"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function NewsroomLatestUpdateSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 border-b border-stone-200">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="flex flex-col items-center gap-10">
          {/* Section Heading */}
          <ScrollReveal className="text-center">
            <h2 className="text-zinc-800 text-2xl sm:text-3xl lg:text-4xl font-bold font-['Space_Grotesk'] uppercase tracking-wider">
              Latest Update
            </h2>
          </ScrollReveal>

          {/* Large Feature Card */}
          <ScrollReveal delay={0.08} className="w-full max-w-[1200px]">
            <div className="w-full bg-stone-50 rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 overflow-hidden shadow-sm flex flex-col lg:flex-row items-stretch">
              {/* Left Image */}
              <div className="relative w-full lg:w-[480px] xl:w-[500px] min-h-[260px] sm:min-h-[300px] lg:min-h-full shrink-0">
                <Image
                  src="/images/newsroom/Background.png"
                  alt="Zoiko Rides Accessibility Framework"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 500px"
                />
              </div>

              {/* Right Content */}
              <div className="flex-1 p-8 sm:p-10 lg:p-12 flex flex-col justify-between items-start gap-6">
                <div className="flex flex-col gap-4">
                  <h3 className="text-zinc-900 text-2xl sm:text-3xl font-semibold font-['Space_Grotesk'] leading-snug">
                    Introducing the Zoiko Rides Accessibility Framework
                  </h3>
                  <p className="text-gray-600 text-base font-normal font-['Inter'] leading-relaxed">
                    Today we&apos;re announcing the Zoiko Rides Accessibility Framework, a comprehensive approach to building accessible mobility systems. This framework establishes standards for rider accommodations, driver accessibility resources, and platform accessibility across all markets where we operate.
                  </p>
                </div>

                <Link
                  href="/accessibility-statement"
                  className="text-blue-600 text-base font-semibold font-['Inter'] hover:underline inline-flex items-center gap-1.5 transition-colors group"
                >
                  Read full announcement <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
