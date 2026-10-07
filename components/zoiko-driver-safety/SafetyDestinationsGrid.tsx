import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Clock,
  ShieldAlert,
  FileText,
  CreditCard,
  UserCheck,
} from "lucide-react";

export default function SafetyDestinationsGrid() {
  const cards = [
    {
      icon: AlertTriangle,
      title: "Emergency / SOS",
      description: "Immediate or severe safety threat.",
      linkText: "Open Emergency / SOS",
      href: "#emergency-flow",
      highlighted: true,
    },
    {
      icon: Clock,
      title: "Active-trip safety",
      description: "Safety concern while a trip is in progress.",
      linkText: "Open active-trip safety",
      href: "#active-trip-safety",
      highlighted: false,
    },
    {
      icon: ShieldAlert,
      title: "Report a safety incident",
      description: "Post-event or non-immediate serious concern.",
      linkText: "Report an incident",
      href: "#report-incident",
      highlighted: false,
    },
    {
      icon: FileText,
      title: "Case follow-up",
      description: "Understand next steps on an existing concern.",
      linkText: "Check safety case",
      href: "#after-reporting",
      highlighted: false,
    },
    {
      icon: CreditCard,
      title: "Claims / insurance",
      description: "Injury, damage or insurance-related follow-up.",
      linkText: "Open claims",
      href: "#claims-restrictions",
      highlighted: false,
    },
    {
      icon: UserCheck,
      title: "Appeal / human review",
      description: "Challenge an applicable adverse action.",
      linkText: "Request review",
      href: "#claims-restrictions",
      highlighted: false,
    },
  ];

  return (
    <section id="safety-destinations" className="bg-white w-full flex items-center justify-center px-6 lg:px-20 py-16 scroll-mt-20">
      <div className="max-w-6xl w-full flex flex-col items-start">
        {/* Section Header */}
        <div className="mb-12 text-left">
          <span className="text-[#6b7280] font-bold text-xs tracking-widest uppercase mb-3 block">
            SIX ROUTES, ONE ARCHITECTURE
          </span>
          <h2 className="text-[#111827] text-3xl sm:text-4xl lg:text-[38px] font-bold tracking-tight leading-tight">
            Every safety-related destination
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {cards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <div
                key={index}
                className={`rounded-2xl p-8 flex flex-col justify-between border transition-all ${
                  card.highlighted
                    ? "bg-[#FFF3D9] border-[#fde68a] shadow-sm"
                    : "bg-white border-[#e5e7eb] hover:border-gray-300"
                }`}
              >
                <div>
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
                      card.highlighted
                        ? "bg-white text-[#d97706] shadow-sm"
                        : "bg-white text-[#2563eb]"
                    }`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-[#111827] text-lg font-bold mb-2">
                    {card.title}
                  </h3>
                  <p className="text-[#4b5563] text-sm leading-relaxed mb-4">
                    {card.description}
                  </p>
                </div>

                <div>
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1.5 text-[#2563eb] hover:underline text-sm font-semibold group"
                  >
                    <span>{card.linkText}</span>
                    <span className="inline-block transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
