"use client";

import React, { useState } from "react";
import Link from "next/link";

interface ReadinessItem {
  id: string;
  title: string;
  description: React.ReactNode;
  badge?: string;
  isHighlighted?: boolean;
  icon: React.ReactNode;
}

const READINESS_ITEMS: ReadinessItem[] = [
  {
    id: "fleet",
    title: "Fleet",
    badge: "Start here",
    isHighlighted: true,
    description: (
      <>
        Your fleet records, capacity and operating
        <br />
        model.
      </>
    ),
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3.25 18.4167H17.3333V14.0833L15.7083 9.75H4.875L3.25 14.0833V18.4167Z" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17.332 11.9165H20.582L22.7487 15.1665V18.4165H17.332" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7.5849 20.1498C8.54219 20.1498 9.31823 19.3737 9.31823 18.4164C9.31823 17.4591 8.54219 16.6831 7.5849 16.6831C6.6276 16.6831 5.85156 17.4591 5.85156 18.4164C5.85156 19.3737 6.6276 20.1498 7.5849 20.1498Z" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round"/>
        <path d="M19.499 20.1498C20.4563 20.1498 21.2323 19.3737 21.2323 18.4164C21.2323 17.4591 20.4563 16.6831 19.499 16.6831C18.5417 16.6831 17.7656 17.4591 17.7656 18.4164C17.7656 19.3737 18.5417 20.1498 19.499 20.1498Z" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "vehicles",
    title: "Vehicles",
    badge: "Start here",
    isHighlighted: true,
    description: (
      <>
        Registration, inspection, insurance, capabilities
        <br />
        and where each vehicle can operate.
      </>
    ),
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.41797 18.4168H20.5846V13.0002L18.418 7.5835H7.58464L5.41797 13.0002V18.4168Z" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5.41797 13H20.5846" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8.66693 20.1498C9.62422 20.1498 10.4003 19.3737 10.4003 18.4164C10.4003 17.4591 9.62422 16.6831 8.66693 16.6831C7.70963 16.6831 6.93359 17.4591 6.93359 18.4164C6.93359 19.3737 7.70963 20.1498 8.66693 20.1498Z" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round"/>
        <path d="M17.3349 20.1498C18.2922 20.1498 19.0682 19.3737 19.0682 18.4164C19.0682 17.4591 18.2922 16.6831 17.3349 16.6831C16.3776 16.6831 15.6016 17.4591 15.6016 18.4164C15.6016 19.3737 16.3776 20.1498 17.3349 20.1498Z" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "operations",
    title: "Operations",
    badge: "Start here",
    isHighlighted: true,
    description: (
      <>
        Shifts, capacity, jobs, exceptions and how you
        <br />
        replace a vehicle or driver.
      </>
    ),
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20.5833 5.4165H5.41667C4.22005 5.4165 3.25 6.38655 3.25 7.58317V20.5832C3.25 21.7798 4.22005 22.7498 5.41667 22.7498H20.5833C21.78 22.7498 22.75 21.7798 22.75 20.5832V7.58317C22.75 6.38655 21.78 5.4165 20.5833 5.4165Z" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3.25 10.8333H22.75M8.66667 3.25V7.58333M17.3333 3.25V7.58333M8.66667 15.1667H11.9167M8.66667 18.4167H15.1667" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "organization",
    title: "Organization",
    description: (
      <>
        Your operator identity and the accountable
        <br />
        business entity behind it.
      </>
    ),
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.33464 22.75V5.41667L13.0013 3.25V22.75M13.0013 8.66667H21.668V22.75M8.66797 8.66667V8.6775M8.66797 13V13.0108M8.66797 17.3333V17.3442M17.3346 13V13.0108M17.3346 17.3333V17.3442M2.16797 22.75H23.8346" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "market",
    title: "Market",
    description: (
      <>
        Requirements differ by city and region, and by
        <br />
        local launch policy.
      </>
    ),
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.0013 22.7498C13.0013 22.7498 20.5846 16.0332 20.5846 9.74984C20.5846 7.73861 19.7857 5.80976 18.3635 4.38761C16.9414 2.96546 15.0125 2.1665 13.0013 2.1665C10.9901 2.1665 9.06123 2.96546 7.63908 4.38761C6.21692 5.80976 5.41797 7.73861 5.41797 9.74984C5.41797 16.0332 13.0013 22.7498 13.0013 22.7498Z" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M13.0013 12.4582C14.4971 12.4582 15.7096 11.2456 15.7096 9.74984C15.7096 8.25407 14.4971 7.0415 13.0013 7.0415C11.5055 7.0415 10.293 8.25407 10.293 9.74984C10.293 11.2456 11.5055 12.4582 13.0013 12.4582Z" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "drivers",
    title: "Drivers",
    description: (
      <>
        Identity, licensing and readiness, each checked
        <br />
        separately.
      </>
    ),
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20.5833 5.4165H5.41667C4.22005 5.4165 3.25 6.38655 3.25 7.58317V18.4165C3.25 19.6131 4.22005 20.5832 5.41667 20.5832H20.5833C21.78 20.5832 22.75 19.6131 22.75 18.4165V7.58317C22.75 6.38655 21.78 5.4165 20.5833 5.4165Z" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9.7487 14.0833C10.9453 14.0833 11.9154 13.1133 11.9154 11.9167C11.9154 10.72 10.9453 9.75 9.7487 9.75C8.55208 9.75 7.58203 10.72 7.58203 11.9167C7.58203 13.1133 8.55208 14.0833 9.7487 14.0833Z" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round"/>
        <path d="M6.5 17.3335C7.15 15.7085 8.34167 15.1668 9.75 15.1668C11.1583 15.1668 12.35 15.7085 13 17.3335M16.25 10.8335H19.5M16.25 14.0835H19.5" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: "compliance",
    title: "Compliance",
    description: (
      <>
        Licences, insurance and documents, kept
        <br />
        current over time.
      </>
    ),
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15.1667 3.25H6.5V22.75H19.5V7.58333L15.1667 3.25Z" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15.1667 3.25V7.58333H19.5M9.75 15.1667L11.9167 17.3333L16.25 13" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "technology",
    title: "Technology",
    description: (
      <>
        API, connector and managed setups each have
        <br />
        different implementation needs.
      </>
    ),
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8.66667 7.58317L3.25 12.9998L8.66667 18.4165M17.3333 7.58317L22.75 12.9998L17.3333 18.4165M14.625 5.4165L11.375 20.5832" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "accessibility",
    title: "Accessibility and specialist services",
    description: (
      <>
        Accurately describing each capability you offer,
        <br />
        and fulfilling it every time.
      </>
    ),
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.0008 6.82481C14.0777 6.82481 14.9508 5.95176 14.9508 4.8748C14.9508 3.79785 14.0777 2.9248 13.0008 2.9248C11.9238 2.9248 11.0508 3.79785 11.0508 4.8748C11.0508 5.95176 11.9238 6.82481 13.0008 6.82481Z" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M13 7.5835V14.0835H18.4167L20.5833 20.5835M13 10.8335H18.4167" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9.75143 12.4585C8.91935 12.7916 8.18293 13.3259 7.60816 14.0136C7.03339 14.7013 6.63825 15.5208 6.45815 16.3988C6.27805 17.2768 6.31862 18.1857 6.57622 19.0441C6.83382 19.9026 7.30041 20.6837 7.93416 21.3174C8.56791 21.9512 9.34901 22.4178 10.2074 22.6754C11.0659 22.933 11.9748 22.9735 12.8528 22.7934C13.7308 22.6133 14.5503 22.2182 15.238 21.6434C15.9257 21.0687 16.46 20.3322 16.7931 19.5002" stroke="#2457FF" strokeWidth="1.84167" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export const ReadinessAreasSection = () => {
  const [operationType, setOperationType] = useState<string>("Fleet owner or operator");
  const [techType, setTechType] = useState<string>("We use a dispatch vendor");

  return (
    <section id="readiness-areas" className="w-full px-4 sm:px-6 lg:px-12 py-16 md:py-24 bg-white flex justify-center">
      <div className="w-full max-w-[1360px] flex flex-col gap-10">
        {/* Section Header */}
        <div>
          <h2 className="text-[#12131C] text-3xl sm:text-4xl lg:text-[44px] font-bold font-['Space_Grotesk'] leading-[1.15] tracking-tight">
            Nine areas to prepare before you
            <br />
            apply
          </h2>
          <p className="mt-3 text-[#4F5262] text-base md:text-lg font-normal font-['Inter'] leading-relaxed w-full max-w-[640px]">
            They matter for every partner. Exact requirements vary by market and are
            <br className="hidden sm:inline" /> confirmed during onboarding.
          </p>
        </div>

        {/* Dynamic Selector Bar */}
        <div className="p-6 rounded-[20px] bg-[rgba(238,240,253,1)] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 flex-1">
            {/* Operation Type Dropdown */}
            <div className="flex-1 min-w-[200px] flex flex-col gap-2">
              <label className="text-[#12131C] text-sm font-semibold font-['Inter']">
                Your operation
              </label>
              <div className="relative">
                <select
                  value={operationType}
                  onChange={(e) => setOperationType(e.target.value)}
                  className="w-full h-12 px-4 pr-10 rounded-xl border border-gray-200 bg-white text-base font-medium font-['Inter'] text-[#12131C] appearance-none focus:outline-none focus:border-blue-600 cursor-pointer shadow-2xs"
                >
                  <option>Fleet owner or operator</option>
                  <option>Independent operator</option>
                  <option>Corporate transport partner</option>
                </select>
                <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                    <path d="M1 1L5 5L9 1" stroke="#12131C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Tech Type Dropdown */}
            <div className="flex-1 min-w-[200px] flex flex-col gap-2">
              <label className="text-[#12131C] text-sm font-semibold font-['Inter']">
                Your technology today
              </label>
              <div className="relative">
                <select
                  value={techType}
                  onChange={(e) => setTechType(e.target.value)}
                  className="w-full h-12 px-4 pr-10 rounded-xl border border-gray-200 bg-white text-base font-medium font-['Inter'] text-[#12131C] appearance-none focus:outline-none focus:border-blue-600 cursor-pointer shadow-2xs"
                >
                  <option>We use a dispatch vendor</option>
                  <option>We built our own custom software</option>
                  <option>We need Zoiko’s tools</option>
                </select>
                <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                    <path d="M1 1L5 5L9 1" stroke="#12131C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Guide Hint Box */}
          <div className="p-4 rounded-xl bg-white border border-gray-200 shadow-2xs flex items-center gap-3">
            <p className="text-[#4F5262] text-sm font-normal font-['Inter'] leading-5">
              Start with the highlighted areas, then read about{" "}
              <Link href="#partnership-models" className="text-[#2457FF] font-semibold underline">
                Connector
              </Link>
              <br />
              <Link href="#partnership-models" className="text-[#2457FF] font-semibold underline">
                Federated
              </Link>
              .
            </p>
          </div>
        </div>

        {/* 9 Cards 3x3 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {READINESS_ITEMS.map((item) => (
            <div
              key={item.id}
              className={`p-6 sm:p-7 rounded-2xl flex flex-col justify-between gap-6 transition-all duration-200 min-h-[190px] border ${
                item.isHighlighted
                  ? "bg-[rgba(247,248,255,1)] border-[rgba(36,87,255,1)] shadow-xs"
                  : "bg-white border border-[rgba(228,226,220,1)] hover:border-gray-300"
              }`}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="size-6 flex items-center justify-center shrink-0 text-[#2457FF]">
                    {item.icon}
                  </div>
                  {item.badge && (
                    <span className="px-2.5 py-1 rounded-full bg-[#EEF2FB] text-[#2457FF] text-xs font-bold font-['Inter']">
                      {item.badge}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="text-[#12131C] text-lg font-bold font-['Space_Grotesk'] leading-snug">
                    {item.title}
                  </h3>
                  <div className="text-[#4F5262] text-sm font-normal font-['Inter'] leading-relaxed mt-2">
                    {item.description}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
