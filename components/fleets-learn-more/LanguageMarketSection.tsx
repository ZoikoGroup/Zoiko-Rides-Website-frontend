"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ChevronRight, Globe, MapPin } from "lucide-react";
import Link from "next/link";

export function LanguageMarketSection() {
  return (
    <section className="bg-slate-900 text-white">
      {/* Top half: Language & Actions */}
      <div className="py-16 border-b border-white/10">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 grid grid-cols-1 md:grid-cols-3 gap-8">
          <ScrollReveal delay={0.1}>
            <h3 className="text-xl font-bold mb-4">What language do you want to read?</h3>
            <p className="text-white/60 mb-6 text-sm">Select your preferred language to read the terms and policies.</p>
            <button className="flex items-center justify-between w-full p-4 rounded-xl border border-white/20 hover:bg-white/5 transition-colors">
              <div className="flex items-center">
                <Globe className="w-5 h-5 mr-3 text-white/70" />
                <span>English (UK)</span>
              </div>
              <ChevronRight className="w-5 h-5 text-white/50" />
            </button>
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
             <Link href="/contact" className="p-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all group flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-lg">Contact fleet support</h4>
                  <p className="text-white/60 text-sm mt-1">Get help with your application</p>
                </div>
                <ChevronRight className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
             </Link>
             <Link href="/help" className="p-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all group flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-lg">Visit help center</h4>
                  <p className="text-white/60 text-sm mt-1">Read our comprehensive guides</p>
                </div>
                <ChevronRight className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
             </Link>
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom half: Check Market */}
      <div className="py-20 bg-slate-50 text-slate-900">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold font-heading">
                Check what's open in your market
              </h2>
              <p className="text-slate-600 text-lg">
                Select your city to see which fleet opportunities and services are currently available.
              </p>
              
              <div className="bg-white p-2 pl-6 rounded-full border border-slate-200 shadow-sm flex items-center max-w-md mt-8">
                <MapPin className="text-slate-400 w-5 h-5 mr-3" />
                <input 
                  type="text" 
                  placeholder="Enter your city" 
                  className="flex-1 outline-none text-slate-900 placeholder:text-slate-400"
                />
                <button className="bg-[#245DFF] hover:bg-blue-600 text-white px-6 py-3 rounded-full font-bold transition-colors">
                  Search
                </button>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2} className="relative aspect-video rounded-3xl overflow-hidden shadow-xl bg-slate-200">
                <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-bold text-xl">
                  Market Map Image
                </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
