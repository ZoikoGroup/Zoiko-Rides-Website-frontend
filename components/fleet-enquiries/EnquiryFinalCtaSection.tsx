"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function EnquiryFinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#0A1128] text-white py-20 sm:py-28">
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0 pointer-events-none ">
        <Image
          src="/images/fleet-enquries/Complementary - Section 18_ Final CTA.png"
          alt="Partnership growth background"
          fill
          className="object-cover object-center"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-center gap-6 text-center">
          <ScrollReveal className="max-w-[700px] flex flex-col items-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white leading-tight tracking-tight">
              Ready to grow with us?
            </h2>
            <p className="mt-4 text-base sm:text-lg font-normal text-white/90 font-sans leading-relaxed max-w-[600px]">
              Join hundreds of transport operators building the future of mobility.
            </p>

            <div className="mt-8 flex justify-center">
              <Link
                href="#enquiry-form"
                className="h-12 px-8 py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-2xl text-base font-bold font-heading inline-flex items-center justify-center gap-2 transition-all duration-200 shadow-sm"
              >
                Start your enquiry
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
