"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function BusinessSafetySection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Content */}
          <ScrollReveal className="lg:col-span-6">
            <div>
              <h2 className="text-3xl font-bold text-zinc-900 sm:text-4xl font-sans">
                Zoiko Business safety
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 font-sans">
                Organizations can manage corporate travel with visibility into safety features,
                rider controls, and incident reporting specific to business accounts. Admins can
                set policies and monitor trips across their team.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 font-sans">
                However, Zoiko Business does not provide unlimited location access or
                surveillance of employees—only trip-specific information relevant to travel
                management and duty of care.
              </p>

              <div className="mt-8">
                <Link
                  href="/business-overview"
                  className="inline-flex rounded-xl bg-brand-blue px-8 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-blue-600 hover:shadow-md font-sans"
                >
                  Explore Zoiko Business
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Image */}
          <ScrollReveal delay={0.15} className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[550px] overflow-hidden rounded-[20px] bg-zinc-200 shadow-md">
              <Image
                src="/images/safety/Background (15).png"
                alt="Zoiko Business safety"
                width={550}
                height={400}
                className="h-[360px] w-full rounded-[20px] object-cover sm:h-[400px]"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
