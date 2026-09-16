"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function ProfileAndContactInfoSection() {
  return (
    <section id="profile-and-contact" className="w-full bg-[#f8fafc] py-20">
      
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-12 px-6 sm:px-10 lg:px-16">

        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Left Text Column */}
          <div className="flex flex-col items-start gap-5">
            <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-[#0A1128] sm:text-4xl md:text-[40px]">
              Profile and contact information
            </h2>

            <p className="font-sans text-base font-normal leading-7 text-slate-700 sm:text-lg sm:leading-8">
              Account profile includes personal/contact attributes, locale, accessibility preferences, and consent records. These are cell-local to you, separate from vehicle information and financial records.
            </p>

            <p className="font-sans text-base font-normal leading-7 text-slate-700 sm:text-lg sm:leading-8">
              The exact fields you can edit depend on the approved account configuration for your market and role. Use your authenticated driver experience to see which details you can manage.
            </p>

            {/* Important Callout */}
            <div className="rounded-xl border-l-4 border-blue-600 bg-white p-4 shadow-sm">
              <p className="font-sans text-base leading-7 text-slate-800">
                <span className="font-bold text-[#0A1128]">Important:</span>{" "}
                Updating your profile does not rewrite your trip history, financial data, verification status, or safety records.
              </p>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="relative h-[340px] sm:h-[400px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
            <Image
              src="/images/driver-resources-account/Managing profile and account settings in the driver app.png"
              alt="Managing profile and account settings in the driver app"
              fill
              className="object-cover object-center"
            />
          </div>
        </div>
            </ScrollReveal>
    </section>
  );
}
