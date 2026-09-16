"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface FitItem {
  title: string;
  description: string;
  icon: string;
}

const fitItems: FitItem[] = [
  {
    title: "Identity",
    description: "Your global subject and authentication linkage",
    icon: "/images/driver-resources-account/icon (1).png",
  },
  {
    title: "Profile",
    description: "Contact, locale and preference attributes",
    icon: "/images/driver-resources-account/icon (2).png",
  },
  {
    title: "Verification",
    description: "Driver-specific product evidence",
    icon: "/images/driver-resources-account/icon (3).png",
  },
  {
    title: "Compliance",
    description: "Licence and market policy documents",
    icon: "/images/driver-resources-account/icon (4).png",
  },
  {
    title: "Vehicle",
    description: "Independently governed eligibility",
    icon: "/images/driver-resources-account/icon (5).png",
  },
  {
    title: "Readiness",
    description: "Result from all the above",
    icon: "/images/driver-resources-account/icon (6).png",
  },
];

export default function HowDriverAccountFitsTogetherSection() {
  return (
    <section id="how-fits-together" className="w-full bg-white py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col items-center gap-12 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-[#0A1128] sm:text-4xl md:text-[40px]">
            How your driver account fits together
          </h2>
          <p className="max-w-[850px] font-sans text-base font-normal text-slate-600 sm:text-lg">
            A driver account is not a single entity—it&apos;s a connected model. Different parts are owned by different teams.
            <br className="hidden sm:inline" /> Understanding the pieces helps you get answers faster.
          </p>
        </div>

        {/* Model Container Card */}
        <div className="w-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {fitItems.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center transition-transform duration-200 hover:-translate-y-1"
              >
                {/* Icon Box */}
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-100 p-2 shadow-inner">
                  <div className="relative h-9 w-9">
                    <Image
                      src={item.icon}
                      alt={item.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* Title */}
                <h3 className="mt-4 font-['Space_Grotesk'] text-base font-bold text-[#0A1128]">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-1 font-sans text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
