"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-900 text-white py-20 lg:py-32">
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/80 to-transparent pointer-events-none" />
      
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-7 flex flex-col justify-start items-start">
            <ScrollReveal className="w-full max-w-[650px]">
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold font-heading text-white leading-[1.1] tracking-tight">
                Learn how partnering<br />with Zoiko Rides works
              </h1>
              
              <p className="mt-6 text-base sm:text-lg font-normal text-white/80 font-sans leading-relaxed">
                Connect your business to a governed mobility network, increasing efficiency and earnings while maintaining full control over your operations.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
                <Link
                  href="/fleet-operators/enquiry"
                  className="h-12 px-8 py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-2xl text-base font-bold font-heading inline-flex items-center justify-center gap-2 transition-all duration-200 shadow-sm"
                >
                  Get started
                </Link>

                <Link
                  href="#benefits"
                  className="h-12 px-8 py-3.5 bg-transparent hover:bg-white/10 text-white rounded-2xl outline outline-2 outline-offset-[-2px] outline-white text-base font-bold font-heading inline-flex items-center justify-center transition-all duration-200"
                >
                  See all benefits
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-5 hidden lg:flex justify-end relative">
            <ScrollReveal delay={0.2} className="w-full max-w-[480px]">
              <div className="relative w-full h-[400px] rounded-3xl overflow-hidden shadow-2xl bg-slate-800 border border-white/10 flex items-center justify-center">
                  <div className="text-white/20 font-bold text-2xl">Premium Fleet Image</div>
              </div>
              <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-2xl overflow-hidden shadow-xl border-4 border-slate-900 bg-slate-700 flex items-center justify-center">
                <div className="text-white/20 font-bold text-center">Mobile App</div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
