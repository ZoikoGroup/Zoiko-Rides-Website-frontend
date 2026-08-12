"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { SectionIntro } from "./shared";

const FAQS = [
  {
    question: "What is Zoiko Rides?",
    answer:
      "Zoiko Rides is a ride-hailing and mobility platform that connects riders with available drivers and transport partners in supported markets.",
  },
  {
    question: "Why was Zoiko Rides established?",
    answer:
      "Zoiko Rides was established to bring fragmented transport capacity together through one governed platform, without requiring a company-owned vehicle fleet.",
  },
  {
    question: "What are Zoiko Rides' vision and mission?",
    answer:
      "Our purpose is to make existing mobility capacity work better; our vision is dependable, accessible and accountable mobility everywhere; our mission is to connect riders, drivers and partners through a governed platform.",
  },
  {
    question: "Is Zoiko Rides a taxi company?",
    answer:
      "No. Zoiko Rides doesn't operate a taxi fleet or set fixed medallion-style fares — it's a technology platform connecting riders with independent drivers and transport partners under local rules.",
  },
  {
    question: "Does Zoiko Rides own the cars?",
    answer:
      "No. Zoiko Rides is a partner-led network. Vehicles are provided by independent drivers and transport partners, not owned by the platform.",
  },
  {
    question: "Are drivers employees of Zoiko Rides?",
    answer:
      "No. Drivers and transport partners operate independently under the eligibility, product and contractual rules that apply in each market.",
  },
  {
    question: "How are rides priced?",
    answer:
      "Prices are based on the trip and market conditions at quote time, and are governed by current product terms. Exact fares vary by market, product and trip.",
  },
  {
    question: "Can I schedule a ride, and does Zoiko Rides provide airport rides?",
    answer:
      "Yes, where those products are live in your market. You can schedule a pickup time in advance or request an airport ride matched with drivers who know the terminal.",
  },
  {
    question: "What safety features does Zoiko Rides provide?",
    answer:
      "Identity verification, live trip sharing, an in-trip emergency button, and 24/7 in-app support are available where live in your market — see the Safety page for details.",
  },
  {
    question: "Is Zoiko Rides accessible to riders with disabilities?",
    answer:
      "We treat accessible product eligibility, rider needs and digital accessibility as product requirements, shown only where genuinely supported in your market.",
  },
  {
    question: "How does Zoiko Rides use my data?",
    answer:
      "Data is used for defined service, safety, support, security, payment and legal purposes. Full details on legal basis, retention and rights are in the Privacy Notice.",
  },
  {
    question: "Can businesses use Zoiko Rides?",
    answer:
      "Yes, where Zoiko for Business is commercially approved and live. Businesses can set travel policies and give teams an easy way to book rides.",
  },
  {
    question: "Where is Zoiko Rides available?",
    answer:
      "Availability varies by city. Enter your city on the site to see whether Zoiko Rides already operates there, or to be notified when it arrives.",
  },
  {
    question: "Who owns or operates Zoiko Rides, and who founded it?",
    answer:
      "Zoiko Rides is a Zoiko Group business, founded and chaired by Lennox McLeod. The specific operating entity is identified in the Terms for each market.",
  },
  {
    question: "How is Zoiko Rides different?",
    answer:
      "Zoiko Rides is built around a partner-led supply network, separated economics, market-specific governed rules, and human oversight of automated decisions — design choices rather than claims of superiority.",
  },
];

const SUMMARY =
  "In one minute: Zoiko Rides connects riders with available drivers and transport partners through a governed mobility platform — built to make everyday, scheduled and airport journeys easier to access, understand and operate responsibly, expanding market by market as supply, regulation and readiness allow.";

export function AboutFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionIntro eyebrow="Questions" heading="Questions about Zoiko Rides" />

          <div className="mt-10 divide-y divide-brand-navy/10 border-t border-brand-navy/10">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="font-semibold text-brand-navy">{faq.question}</span>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center text-brand-blue">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="pb-4 text-sm text-brand-navy/60">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl bg-brand-blue/5 p-6 text-sm text-brand-navy/70">
            {SUMMARY}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
