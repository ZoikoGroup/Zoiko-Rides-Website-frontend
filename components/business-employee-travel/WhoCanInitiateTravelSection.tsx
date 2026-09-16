"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function WhoCanInitiateTravelSection() {
  return (
    <section className="w-full bg-white py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-start gap-8 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col items-start gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-semibold tracking-wider text-zinc-500 uppercase">
            TWO WAYS A TRIP CAN START
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl md:text-[40px]">
            Who can initiate travel
          </h2>
        </div>

        {/* 2 Comparison Cards */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 1: Employee-arranged */}
          <div className="flex flex-col justify-between rounded-[20px] border border-stone-200 bg-white p-7 shadow-sm transition-all duration-200 hover:shadow-md">
            <div>
              <h3 className="font-['Space_Grotesk'] text-lg font-bold text-zinc-900 sm:text-xl">
                Employee-arranged
              </h3>
              <p className="mt-3 font-sans text-sm font-normal leading-6 text-zinc-600">
                Where enabled, an eligible employee can request their own work ride directly, within their organization&apos;s policy.
              </p>
            </div>

            {/* Orange Callout Banner */}
            <div className="mt-6 flex items-start gap-3 rounded-[10px] bg-orange-100/80 p-3.5 text-yellow-800">
              <img 
                src="/images/business-employee-travel/SVG.png"
                alt="icon"
              />
              <p className="font-sans text-xs font-normal leading-5">
                Not every employee has unrestricted self-service — this depends on organization setup.
              </p>
            </div>
          </div>

          {/* Card 2: Administrator / delegate-arranged */}
          <div className="flex flex-col justify-between rounded-[20px] border border-stone-200 bg-white p-7 shadow-sm transition-all duration-200 hover:shadow-md">
            <div>
              <h3 className="font-['Space_Grotesk'] text-lg font-bold text-zinc-900 sm:text-xl">
                Administrator / delegate-arranged
              </h3>
              <p className="mt-3 font-sans text-sm font-normal leading-6 text-zinc-600">
                Where permitted, an authorized administrator or delegate can arrange a ride on a traveler&apos;s behalf.
              </p>
            </div>

            {/* Orange Callout Banner */}
            <div className="mt-6 flex items-start gap-3 rounded-[10px] bg-orange-100/80 p-3.5 text-yellow-800">
              <img 
                src="/images/business-employee-travel/SVG.png"
                alt="icon"
              />
              <p className="font-sans text-xs font-normal leading-5">
                Permissions are authenticated, server-side and scoped — never shown as an internal permission screen here.
              </p>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
