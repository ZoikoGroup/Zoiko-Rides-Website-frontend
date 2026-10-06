"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Truck, Users, FileText, CreditCard, Car, Building2 } from "lucide-react";

export function PreparationSection() {
  const [activeTab, setActiveTab] = useState("fleet");

  const cards = [
    { icon: <Truck />, title: "Fleet details", desc: "Company name, registration, and operating license." },
    { icon: <Users />, title: "Drivers", desc: "Valid driving licenses and background checks." },
    { icon: <FileText />, title: "Documents", desc: "Insurance policies and tax identification." },
    { icon: <CreditCard />, title: "Bank details", desc: "Corporate bank account for weekly payouts." },
    { icon: <Car />, title: "Vehicles", desc: "Vehicle registration and inspection reports." },
    { icon: <Building2 />, title: "Approvals", desc: "Local authority operating approvals." },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-4 text-center">
            What you need to prepare before you apply
          </h2>
          <p className="text-slate-600 mb-10 text-center max-w-2xl mx-auto">
            Ensure you have these documents and details ready to expedite your onboarding process.
          </p>
        </ScrollReveal>

        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-slate-200 rounded-full p-1">
            <button
              onClick={() => setActiveTab("fleet")}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                activeTab === "fleet" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Fleet Operator
            </button>
            <button
              onClick={() => setActiveTab("non-driving")}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                activeTab === "non-driving" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Non-driving partner
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1}>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-full hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-[#245DFF] mb-4">
                  {card.icon}
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">{card.title}</h4>
                <p className="text-slate-600 text-sm">{card.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
