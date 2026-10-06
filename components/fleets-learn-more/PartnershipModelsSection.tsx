"use client";

import React, { useState } from "react";

interface ModelInfo {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  icon: React.ReactNode;
  oftenSuits: string;
  howYouConnect: React.ReactNode;
  whatZoikoGoverns: string;
  image: string;
}

const MODELS: ModelInfo[] = [
  {
    id: "api-federated",
    title: "API Federated",
    subtitle: "Connect your own systems directly",
    tagline: "Direct system-to-system participation.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 7L3 12L8 17M16 7L21 12L16 17M13.5 5L10.5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    oftenSuits: "Larger operators with modern booking and dispatch systems",
    howYouConnect: (
      <>
        REST APIs and webhooks or event streaming, with certification before
        <br className="hidden sm:inline" /> going live
      </>
    ),
    whatZoikoGoverns: "Booking, trip, quality, eligibility and record-keeping standards",
    image: "/fleets-learn-more/api_federated_man.png",
  },
  {
    id: "connector-federated",
    title: "Connector Federated",
    subtitle: "Join through your dispatch software",
    tagline: "Integrated through verified dispatch and fleet software partners.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 3V8M15 3V8M12 18C13.5913 18 15.1174 17.3679 16.2426 16.2426C17.3679 15.1174 18 13.5913 18 12V8H6V12C6 13.5913 6.63214 15.1174 7.75736 16.2426C8.88258 17.3679 10.4087 18 12 18ZM12 18V21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    oftenSuits: "Fleets already using recognized dispatch platforms like Autocab, iCabbi, or similar",
    howYouConnect: (
      <>
        Turn on the Zoiko Rides integration in your dispatch platform settings
        <br className="hidden sm:inline" /> with zero custom code
      </>
    ),
    whatZoikoGoverns: "Standardized trip requirements, marketplace rules, and customer service benchmarks",
    image: "/fleets-learn-more/Driver and passenger smiling inside a car.png",
  },
  {
    id: "zoiko-managed",
    title: "Zoiko Managed",
    subtitle: "Run your fleet in Zoiko’s tools",
    tagline: "Full-suite fleet operations powered entirely by Zoiko Rides portal.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 4H5C3.89543 4 3 4.89543 3 6V15C3 16.1046 3.89543 17 5 17H19C20.1046 17 21 16.1046 21 15V6C21 4.89543 20.1046 4 19 4Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 21H16M12 17V21M7 9H12M7 12H15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    oftenSuits: "Growing fleet owners, independent operators, and vehicle leasing partners",
    howYouConnect: (
      <>
        Onboard directly via Zoiko Fleet Manager web portal and driver
        <br className="hidden sm:inline" /> companion app
      </>
    ),
    whatZoikoGoverns: "Automated dispatch, fleet tracking, weekly settlements, and compliance verification",
    image: "/fleets-learn-more/Rider getting into a partner vehicle.png",
  },
];

export const PartnershipModelsSection = () => {
  const [activeTab, setActiveTab] = useState<string>("api-federated");
  const selectedModel = MODELS.find((m) => m.id === activeTab) || MODELS[0];

  return (
    <section id="partnership-models" className="w-full px-4 sm:px-6 lg:px-12 py-16 md:py-24 bg-white flex justify-center">
      <div className="w-full max-w-[1360px] flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <h2 className="text-[#12131C] text-3xl sm:text-4xl lg:text-[44px] font-bold font-['Space_Grotesk'] leading-[1.15] tracking-tight">
            Three ways to work with Zoiko
            <br />
            Rides
          </h2>
          <p className="mt-3 text-[#4F5262] text-base md:text-lg font-normal font-['Inter'] leading-relaxed max-w-[580px]">
            No model is better than another. The right fit depends on
            <br className="hidden sm:inline" /> your systems, your market and how you operate today.
          </p>
        </div>

        {/* Tab Selection Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {MODELS.map((model) => {
            const isActive = activeTab === model.id;
            return (
              <button
                key={model.id}
                type="button"
                onClick={() => setActiveTab(model.id)}
                className={`p-5 rounded-2xl flex items-center gap-4 text-left transition-all cursor-pointer border ${
                  isActive
                    ? "bg-[#12131C] text-white border-[#12131C] shadow-lg"
                    : "bg-white text-[#12131C] border-[#E5E7EB] hover:border-gray-300 hover:bg-gray-50/60"
                }`}
              >
                <div
                  className={`size-11 rounded-xl flex items-center justify-center shrink-0 ${
                    isActive ? "bg-white/10 text-[#8FA8FF]" : "bg-[#F3F4F6] text-[#4F5262]"
                  }`}
                >
                  {model.icon}
                </div>
                <div>
                  <h3 className={`text-base font-bold font-['Space_Grotesk'] leading-snug ${isActive ? "text-white" : "text-[#12131C]"}`}>
                    {model.title}
                  </h3>
                  <p className={`text-xs font-normal font-['Inter'] mt-0.5 ${isActive ? "text-gray-400" : "text-gray-500"}`}>
                    {model.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Model Details Panel */}
        <div className="p-6 sm:p-10 lg:p-12 rounded-[32px] bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col lg:flex-row justify-between items-center gap-10">
          <div className="flex-1 w-full flex flex-col gap-6">
            <div>
              <h3 className="text-[#12131C] text-2xl sm:text-3xl font-bold font-['Space_Grotesk']">
                {selectedModel.title}
              </h3>
              <p className="text-[#4F5262] text-base font-normal font-['Inter'] mt-1">
                {selectedModel.tagline}
              </p>
            </div>

            <div className="flex flex-col divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
              <div className="py-4.5">
                <span className="text-[#2457FF] text-sm font-semibold font-['Inter']">
                  Often suits
                </span>
                <p className="text-[#12131C] text-base font-medium font-['Inter'] mt-1.5 leading-relaxed">
                  {selectedModel.oftenSuits}
                </p>
              </div>

              <div className="py-4.5">
                <span className="text-[#2457FF] text-sm font-semibold font-['Inter']">
                  How you connect
                </span>
                <div className="text-[#12131C] text-base font-medium font-['Inter'] mt-1.5 leading-relaxed">
                  {selectedModel.howYouConnect}
                </div>
              </div>

              <div className="py-4.5">
                <span className="text-[#2457FF] text-sm font-semibold font-['Inter']">
                  What Zoiko still governs
                </span>
                <p className="text-[#12131C] text-base font-medium font-['Inter'] mt-1.5 leading-relaxed">
                  {selectedModel.whatZoikoGoverns}
                </p>
              </div>
            </div>
          </div>

          {/* Right Image Container */}
          <div className="w-full lg:w-[480px] h-[320px] sm:h-[380px] rounded-3xl overflow-hidden shadow-sm shrink-0 bg-[#E2E8F0]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="w-full h-full object-cover object-center"
              src={selectedModel.image}
              alt={selectedModel.title}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
