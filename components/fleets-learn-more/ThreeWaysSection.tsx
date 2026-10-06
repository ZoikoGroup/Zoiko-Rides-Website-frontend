"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export function ThreeWaysSection() {
  const [activeTab, setActiveTab] = useState("vehicles");

  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-4">
            Three ways to earn with Zoiko Rides
          </h2>
          <p className="text-slate-600 mb-10 max-w-2xl">
            Depending on your business structure and available assets, you can choose the best way to partner with us.
          </p>
        </ScrollReveal>

        <div className="mb-8 border-b border-slate-200">
          <div className="flex space-x-8 overflow-x-auto pb-px">
            {["vehicles", "drivers", "none"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 whitespace-nowrap text-lg font-bold transition-colors ${
                  activeTab === tab
                    ? "text-[#245DFF] border-b-2 border-[#245DFF]"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {tab === "vehicles" && "With your vehicles"}
                {tab === "drivers" && "With your drivers"}
                {tab === "none" && "Without vehicles"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal delay={0.1}>
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                {activeTab === "vehicles" && "With your vehicles"}
                {activeTab === "drivers" && "With your drivers"}
                {activeTab === "none" && "Without vehicles"}
              </h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Maximize the earning potential of your assets. Manage your drivers and vehicles seamlessly through our platform, ensuring they are always on the move and generating revenue.
              </p>
              <ul className="space-y-4 mb-8">
                {["Dedicated account management", "Real-time analytics and tracking", "Automated weekly payouts"].map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[#245DFF] mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/fleet-operators/enquiry"
                className="inline-flex items-center text-[#245DFF] font-bold hover:text-blue-700 transition-colors"
              >
                Get started <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-slate-200">
            <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-bold text-xl">
              Driver/Vehicle Image
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
