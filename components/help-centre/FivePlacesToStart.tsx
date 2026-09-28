import React from "react";
import { Box, CreditCard, Clock, PlusCircle, HelpCircle } from "lucide-react";

export default function FivePlacesToStart() {
  const cards = [
    {
      title: "Lost item",
      description: "Left something in a ride.",
      icon: <Box className="w-5 h-5 text-[#2457FF]" />,
    },
    {
      title: "Fare",
      description: "Understand a price or charge.",
      icon: <CreditCard className="w-5 h-5 text-[#2457FF]" />,
    },
    {
      title: "Service",
      description: "Something about how a ride went.",
      icon: <Clock className="w-5 h-5 text-[#2457FF]" />,
    },
    {
      title: "Accessibility",
      description: "Assistance needs or concerns.",
      icon: <PlusCircle className="w-5 h-5 text-[#2457FF]" />,
    },
    {
      title: "Non-emergency support",
      description: "Anything else, non-urgent.",
      icon: <HelpCircle className="w-5 h-5 text-[#2457FF]" />,
    },
  ];

  return (
    <div className="w-full bg-white py-16 px-4 md:px-8 flex justify-center font-sans">
      <div className="w-full max-w-6xl flex flex-col items-start">
        {/* Header Section */}
        <div className="mb-10 text-left">
          <span className="text-xs font-semibold font-['Space_Grotesk'] tracking-widest text-neutral-500 uppercase mb-3 block">
            BROWSE BY TOPIC
          </span>
          <h1 className="text-3xl md:text-4xl font-['Space_Grotesk'] lg:text-5xl font-bold tracking-tight text-neutral-900 mb-2">
            Five places to start
          </h1>
          <p className="text-sm md:text-base text-neutral-600">
            Launch topics only — each one routes to its approved, source-backed
            destination.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 w-full">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[#E6F9F6] flex items-center justify-center">
                  {card.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-neutral-900">
                    {card.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
