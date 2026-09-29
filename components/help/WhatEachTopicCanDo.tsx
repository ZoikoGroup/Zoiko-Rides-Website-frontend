import React from 'react';
import { CreditCard, Box, Clock, PlusCircle } from 'lucide-react';

export default function WhatEachTopicCanDo() {
  const cards = [
    {
      title: "Fare",
      description: "Explains and routes — never recalculates or edits a fare here.",
      icon: <CreditCard className="w-5 h-5 text-blue-600" />,
    },
    {
      title: "Lost item",
      description: "Can't promise driver contact, recovery, fees or timing.",
      icon: <Box className="w-5 h-5 text-blue-600" />,
    },
    {
      title: "Service",
      description: "Uses your actual trip context — never a guessed one.",
      icon: <Clock className="w-5 h-5 text-blue-600" />,
    },
    {
      title: "Accessibility",
      description: "Minimum-necessary context only — never inferred.",
      icon: <PlusCircle className="w-5 h-5 text-blue-600" />,
    },
  ];

  return (
    <div className="w-full bg-[#F5F4F1] py-16 px-4 md:px-8 flex justify-center font-sans">
      <div className="w-full max-w-6xl flex flex-col items-start">
        
        {/* Header Section */}
        <div className="mb-10 text-left">
          <span className="text-xs font-['Space_Grotesk'] font-semibold tracking-widest text-neutral-500 uppercase mb-3 block">
            GOOD TO KNOW
          </span>
          <h1 className="text-3xl font-['Space_Grotesk'] md:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-900 mb-2">
            What each topic can — and can&apos;t — do
          </h1>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border border-neutral-200/80 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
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