"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const commonExamples = [
  {
    title: "Visitors",
    description: "Guests coming to your office or a scheduled meeting.",
    image: "/images/business-guest-travel/Visitors being welcomed for a business trip.png",
    badge: "Common example",
  },
  {
    title: "Candidates",
    description: "Interview travel arranged on someone's behalf.",
    image: "/images/business-guest-travel/Driver's point of view for a candidate's ride.png",
    badge: "Common example",
  },
  {
    title: "Customers / partners",
    description: "Travel arranged for an external relationship.",
    image: "/images/business-guest-travel/Vehicle for customer or partner travel.png",
    badge: "Common example",
  },
  {
    title: "Contractors",
    description: "Short-term or project-based travel needs.",
    image: "/images/business-guest-travel/Vehicle for contractor travel.png",
    badge: "Common example",
  },
  {
    title: "Event guests",
    description: "Coordinated travel for a hosted event.",
    image: "/images/business-guest-travel/Vehicle for event guest travel.png",
    badge: "Common example",
  },
];

export default function CommonExamplesSection() {
  return (
    <section className="w-full bg-[#F8FAFC] py-16 sm:py-20 md:py-24">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[880px] flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-slate-500">
            COMMON EXAMPLES
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-gray-900 sm:text-4xl">
            Who organizations typically arrange this for
          </h2>
          <p className="font-sans text-base leading-relaxed text-slate-600 sm:text-lg">
            These are examples of common use, not automatic eligibility — your organization&apos;s policy and market configuration decide what&apos;s actually available.
          </p>
        </div>

        {/* 5 Cards Grid */}
        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {commonExamples.map((example, index) => (
            <div
              key={index}
              className="flex flex-col overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative h-48 w-full bg-slate-100">
                <Image
                  src={example.image}
                  alt={example.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-['Space_Grotesk'] text-base font-bold text-gray-900 sm:text-lg">
                    {example.title}
                  </h3>
                  <p className="font-sans text-xs leading-relaxed text-slate-500 sm:text-sm">
                    {example.description}
                  </p>
                </div>

                <div className="mt-5">
                  <span className="inline-flex rounded-full bg-blue-50 px-3.5 py-1.5 font-sans text-xs font-bold text-blue-600">
                    {example.badge}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Callout Notice */}
        <div className="flex items-center gap-2.5 pt-2">
          <svg className="h-4 w-4 shrink-0 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
          <p className="font-sans text-xs text-slate-500 sm:text-sm">
            Guest travel is distinct from{" "}
            <Link
              href="/business-employee-travel"
              className="font-medium text-blue-600 underline hover:text-blue-700"
            >
              Employee travel
            </Link>{" "}
            and{" "}
            <Link
              href="/business-airport-travel"
              className="font-medium text-blue-600 underline hover:text-blue-700"
            >
              Airport travel
            </Link>{" "}
            — each has its own policy and page.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
