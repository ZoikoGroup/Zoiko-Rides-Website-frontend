"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const requirementPoints = [
  "Effective-dated (they can change)",
  "Market-specific (different for each location)",
  "Policy-governed (set by Zoiko Rides and your jurisdiction)",
  "Separately tracked from your identity",
];

export default function LicenceComplianceTrainingSection() {
  return (
    <section id="licence-and-compliance" className="w-full bg-[#f8fafc] py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-12 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex w-full flex-col items-start gap-4">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-[#0A1128] sm:text-4xl md:text-[40px]">
            Licence, compliance and training
          </h2>
          <p className="max-w-[850px] font-sans text-base font-normal text-slate-600 sm:text-lg">
            Driver requirements are governed by the laws and policies of your market and jurisdiction. They are not universal and can change.
          </p>
        </div>

        {/* 2 Column Layout */}
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Left Column: Image */}
          <div className="relative h-[340px] sm:h-[400px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
            <Image
              src="/images/driver-resources-account/Reviewing driver requirements and compliance documents.png"
              alt="Reviewing driver requirements and compliance documents"
              fill
              className="object-cover object-center"
            />
          </div>

          {/* Right Column: Text and points */}
          <div className="flex flex-col items-start gap-4">
            <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-[#0A1128]">
              How requirements work
            </h3>

            <p className="font-sans text-base font-normal leading-7 text-slate-700">
              Each market has its own legal and operational requirements. These include things like a valid driver&apos;s licence, background checks, safety training, and insurance.
            </p>

            <p className="font-sans text-base font-semibold text-[#0A1128]">
              These requirements are:
            </p>

            <div className="flex flex-col gap-3">
              {requirementPoints.map((point, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center text-sm font-bold text-blue-600">
                    ✓
                  </span>
                  <span className="font-sans text-base font-medium text-[#0A1128]">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-2 font-sans text-base font-normal leading-7 text-slate-600">
              The authenticated driver experience shows your compliance status for your market. If something needs attention, you&apos;ll see it there.
            </p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
