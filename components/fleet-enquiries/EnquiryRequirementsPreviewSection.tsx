"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const REQUIREMENTS = [
  {
    icon:"/images/fleet-enquries/image 10.png",
    title: "Legal & Licensing",
    description:
      "Operator identity, licence verification, and jurisdiction compliance.",
  },
  {
    icon:"/images/fleet-enquries/image 11.png",
    title: "Insurance",
    description:
      "Proof of coverage and applicable liability.",
  },
  {
    icon:"/images/fleet-enquries/image 12.png",
    title: "Quality Standards",
    description:
      "Vehicle condition, driver eligibility, and safety compliance.",
  },
];

export function EnquiryRequirementsPreviewSection() {
  return (
    <section className="bg-white py-16 sm:py-20 overflow-hidden border-t border-[#F1F5F9]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-center gap-10">
          {/* Header */}
          <ScrollReveal className="text-center max-w-[800px]">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] leading-tight">
              Requirements preview
            </h2>
            <p className="mt-4 text-base sm:text-lg font-normal text-[#64748B] font-sans leading-relaxed">
              Every partner meets core standards. Specific requirements depend on market and
              operating model.
            </p>
          </ScrollReveal>

          {/* 3 Requirement Cards */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {REQUIREMENTS.map((item, index) => (
              <ScrollReveal
                key={item.title}
                delay={index * 0.1}
                className="h-full"
              >
                <div className="h-full bg-white rounded-3xl p-8 outline outline-1 outline-offset-[-1px] outline-[#E2E8F0] hover:outline-[#CBD5E1] transition-all duration-200 shadow-sm flex flex-col items-center text-center justify-start gap-4">
                  <div className="flex gap-2">
                  <img src={item.icon}></img>
                  <h3 className="text-xl font-bold font-heading text-[#0F172A]">
                    {item.title}
                  </h3></div>
                  <p className="text-sm font-normal text-[#64748B] font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* CTA Link Button */}
          <ScrollReveal delay={0.2}>
            <Link
              href="/fleet-and-partner-requirements"
              className="mt-2 h-12 px-8 py-3.5 bg-white hover:bg-slate-50 text-[#245DFF] rounded-2xl outline outline-2 outline-offset-[-2px] outline-[#245DFF] text-base font-bold font-heading inline-flex items-center justify-center gap-2 transition-all duration-200"
            >
              View all requirements
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
