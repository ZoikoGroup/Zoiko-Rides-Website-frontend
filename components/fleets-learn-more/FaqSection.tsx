"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ChevronDown } from "lucide-react";

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "Are there limits to how many vehicles I can list?",
      a: "No, there are no strict limits. However, all vehicles must meet our safety and quality standards, and your account will be reviewed based on performance.",
    },
    {
      q: "How are payments managed and processed?",
      a: "Payments are processed weekly. All earnings from your fleet's trips are aggregated and deposited directly into your registered corporate bank account.",
    },
    {
      q: "Can I use my own drivers?",
      a: "Yes, you can onboard your own drivers. They must pass our standard background checks and have valid driving licenses.",
    },
    {
      q: "What insurance requirements apply?",
      a: "Fleet operators are required to maintain commercial auto insurance. Specific coverage requirements vary by region and vehicle type.",
    },
    {
      q: "Do you provide vehicles if we don't have our own?",
      a: "We offer vehicle leasing options through our partner network in select markets. Contact our sales team for availability.",
    },
    {
      q: "How do I contact fleet support?",
      a: "Fleet operators have access to a dedicated support portal, priority phone line, and an assigned account manager.",
    },
    {
      q: "What happens if a driver is involved in an accident?",
      a: "Our incident response team is available 24/7. Drivers should report incidents immediately through the app for assistance.",
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-[800px] px-6 sm:px-12">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-12 text-center">
            Frequently asked questions
          </h2>
        </ScrollReveal>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.05}>
              <div 
                className={`border rounded-2xl transition-all duration-200 ${
                  openIdx === idx ? "border-[#245DFF] shadow-md bg-blue-50/30" : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <button
                  className="w-full flex items-center justify-between p-6 text-left"
                  onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                >
                  <span className="font-bold text-lg text-slate-900">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${openIdx === idx ? "rotate-180 text-[#245DFF]" : ""}`} />
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ${
                    openIdx === idx ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="px-6 pb-6 text-slate-600">
                    {faq.a}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
