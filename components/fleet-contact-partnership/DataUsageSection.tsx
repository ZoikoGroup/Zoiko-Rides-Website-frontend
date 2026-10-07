"use client";

import { Check, X } from "lucide-react";

export default function DataUsageSection() {
  return (
    <section className="w-full bg-[#0B1528] px-5 py-16 text-white sm:px-8 md:px-12 lg:px-20 lg:py-20 xl:px-36">
      <div className="mx-auto max-w-[1240px]">
        {/* Title */}
        

        {/* 2 Comparison Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: What we use it for */}
          <div className="max-w-[620px]">
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight sm:text-4xl">
            We only ask what we need to route your enquiry
          </h2>
        </div>

          <div className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-7">
            <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-white sm:text-xl">
              What we use it for
            </h3>

            <ul className="mt-5 flex flex-col gap-3 font-['Inter'] text-sm leading-6 text-blue-100 sm:text-base">
              <li className="flex items-start gap-3">
                  <span  className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                <span>Sending your enquiry to the right team</span>
              </li>
              <li className="flex items-start gap-3">
                  <span  className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                <span>Getting back to you about it</span>
              </li>
              <li className="flex items-start gap-3">
                  <span  className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                <span>Keeping a record of the enquiry</span>
              </li>
            </ul>
          </div>

          {/* Card 2: What it doesn't do */}
          <div className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-7">
            <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-white sm:text-xl">
              What it doesn’t do
            </h3>

            <ul className="mt-5 flex flex-col gap-3 font-['Inter'] text-sm leading-6 text-blue-100 sm:text-base">
              <li className="flex items-start gap-3">
                  <span  className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                <span>Create a partner account</span>
              </li>
              <li className="flex items-start gap-3">
                  <span  className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                <span>Decide eligibility or terms</span>
              </li>
              <li className="flex items-start gap-3">
                  <span  className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                <span>Grant API or system access</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
