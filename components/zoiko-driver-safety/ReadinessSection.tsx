import React from "react";
import Image from "next/image";

export default function ReadinessSection() {
  const items = [
    {
      title: "Driver readiness",
      description:
        "Identity, driver, vehicle, document and restriction checks contribute to your readiness — never a hidden risk score.",
    },
    {
      title: "Accessibility preparation",
      description:
        "Rider assistance requirements are shown in the canonical trip flow, not guessed here.",
    },
    {
      title: "Emergency familiarity",
      description: "Review your approved emergency path before you go online.",
    },
  ];

  return (
    <section id="readiness" className="bg-white w-full flex items-center justify-center px-6 lg:px-20 py-16 scroll-mt-20">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Content Area */}
        <div className="flex flex-col items-start text-left">
          <span className="text-[#6b7280] font-bold text-xs tracking-widest uppercase mb-3">
            BEFORE YOU DRIVE
          </span>
          <h2 className="text-[#111827] text-3xl sm:text-[30px] font-bold tracking-tight leading-tight mb-4">
            Readiness and preventive safety
          </h2>

          <div className="flex flex-col gap-4 w-full">
            {items.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-sm transition-all hover:border-gray-300"
              >
                <h3 className="text-[#111827] text-base font-bold">
                  {item.title}
                </h3>
                <p className="text-[#4b5563] text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image Area */}
        <div className="w-full flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[560px] aspect-[4/3] rounded-2xl overflow-hidden shadow-sm border border-[#e5e7eb]">
            <Image
              src="/images/driver/2.png"
              alt="Driver holding steering wheel inside vehicle"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
