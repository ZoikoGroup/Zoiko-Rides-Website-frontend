"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const FAQ_ITEMS = [
  {
    question: "What happens after I submit an enquiry?",
    answer:
      "Our partner onboarding team reviews your operating profile, vehicle fleet size, and geographic scope. A partnership specialist will contact you within 2–3 business days with specific next steps for your market.",
  },
  {
    question: "Is this an application form?",
    answer:
      "No, this enquiry is an initial exploration to understand your operating model and recommend the most suitable integration path (API Federated, Connector Federated, or Zoiko Managed).",
  },
  {
    question: "Can I upload documents now?",
    answer:
      "Document uploads for operator licenses, vehicle audits, and insurance certificates will take place during Step 2 (Evidence stage) after your operating model is confirmed.",
  },
  {
    question: "Do you operate in my city?",
    answer:
      "Zoiko Rides operates across major metropolitan areas and is actively expanding into new markets. We welcome enquiries from all regions to assess upcoming network launches.",
  },
  {
    question: "What are the three integration paths?",
    answer:
      "API Federated allows direct API/webhook connection; Connector Federated uses standardized platform adapters for common dispatch software; Zoiko Managed provides a turnkey DriverX app and management console.",
  },
  {
    question: "Is there a minimum fleet size?",
    answer:
      "There is no universal minimum fleet size. We partner with individual operators, small and mid-sized fleets, as well as enterprise transit providers.",
  },
];

export function EnquiryFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-16 sm:py-20 overflow-hidden border-t border-[#F1F5F9]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <div className="mx-auto max-w-[1160px] flex flex-col justify-start items-start gap-10">
          <ScrollReveal>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#0F172A] leading-tight">
              Frequently asked questions
            </h2>
          </ScrollReveal>

          {/* FAQ Accordion List */}
          <div className="w-full flex flex-col gap-4">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <ScrollReveal key={item.question} delay={index * 0.05} className="w-full">
                  <div className="w-full bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E2E8F0] hover:outline-[#CBD5E1] transition-all duration-200 overflow-hidden shadow-sm">
                    <button
                      type="button"
                      onClick={() => toggleFaq(index)}
                      className="w-full p-6 sm:p-8 flex items-center justify-between gap-4 text-left transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="text-base sm:text-lg font-bold font-heading text-[#0F172A]">
                        {item.question}
                      </span>
                      <div
                        className={`h-8 w-8 shrink-0 rounded-full bg-slate-50 flex items-center justify-center text-[#0F172A] transition-transform duration-200 ${
                          isOpen ? "rotate-180 bg-blue-50 text-[#245DFF]" : ""
                        }`}
                      >
                        <ChevronDown className="h-5 w-5" />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-0 text-sm sm:text-base font-normal text-[#64748B] font-sans leading-relaxed border-t border-slate-100/80">
                        <p className="pt-4">{item.answer}</p>
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
