"use client";

import {  UserCheck, type LucideIcon, Clock12, CircleCheck,  CreditCard, UserRound } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

interface PersonaCard {
  icon: LucideIcon;
  title: string;
  description: string;
}

const PERSONAS: PersonaCard[] = [
  {
    icon: Clock12,
    title: "Evaluating Zoiko for Business",
    description: "See the commercial structure and included capabilities before you commit to anything.",
  },
  {
    icon: CircleCheck,
    title: "Small or growing team",
    description: "Understand what you can start with, and what needs an organization agreement first.",
  },
  {
    icon: CreditCard,
    title: "Finance reviewer",
    description: "See how ride charges, statements and invoices are structured and where they come from.",
  },
  {
    icon: UserRound,
    title: "Travel administrator",
    description: "See which admin and policy capabilities are included, and where to find workflow detail.",
  },
];

export function WhoThisIsForSection() {
  return (
    <section className="py-20 bg-[#F7F8F9] border-t border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Header */}
          <div className="mb-10">
            <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase">
              WHO THIS IS FOR
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-tight">
              Whatever you&apos;re trying to figure out
            </h2>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PERSONAS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="p-5 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] flex flex-col justify-between items-start gap-3 shadow-xs hover:shadow-md transition-all duration-200"
                >
                  <div className="w-8 h-8 bg-[#F1F5F9] rounded-lg flex items-center justify-center text-[#245DFF] shrink-0">
                    <Icon className="w-4 h-4 stroke-[2]" />
                  </div>

                  <div className="flex-1 flex flex-col justify-start items-start gap-1">
                    <h3 className="text-sm font-bold text-[#0B1528] font-heading leading-5">
                      {card.title}
                    </h3>
                    <p className="text-xs font-normal text-[#64748B] font-sans leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
