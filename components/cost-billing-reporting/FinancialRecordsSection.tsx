"use client";

import { useEffect, useRef, useState } from "react";

const records = [
  {
    num: 1,
    title: "Accepted trip price",
    description:
      "The price agreed for a booking. Only governed adjustments can change it.",
    badge: "Pricing",
    highlight: false,
  },
  {
    num: 2,
    title: "Adjustments and refunds",
    description: "Changes create a new record. History is never rewritten.",
    badge: "Finance",
    highlight: false,
  },
  {
    num: 3,
    title: "Ledger postings",
    description: "The authoritative record used to work out balances.",
    badge: "Source of truth",
    highlight: true,
  },
  {
    num: 4,
    title: "Statements and invoices",
    description: "Business documents generated from the ledger.",
    badge: "Billing",
    highlight: false,
  },
  {
    num: 5,
    title: "Operational reports",
    description:
      "Summaries for monitoring and analysis. Useful, but not financial truth.",
    badge: "Derived view",
    highlight: false,
  },
];

export default function FinancialRecordsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="financial-records"
      ref={sectionRef}
      className={`w-full scroll-mt-20 bg-[#0B1528] px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1160px]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[380px_1fr] lg:gap-16">
          {/* Left Column */}
          <div className="flex flex-col items-start">
            <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Five kinds of
              <br />
              financial record
            </h2>

            <p className="mt-4 font-['Inter'] text-base leading-7 text-[#BFDBFE]">
              Each one has a different job. Knowing which is which tells you
              where to look when something doesn’t match.
            </p>

            {/* Orange border callout box */}
            <div className="mt-7 border-l-[3px] border-amber-500 pl-5">
              <h4 className="font-['Inter'] text-base font-bold text-white">
                Kept separate on purpose
              </h4>
              <p className="mt-1 font-['Inter'] text-sm leading-6 text-[#94A3B8]">
                What a passenger pays, what drivers and fleets earn, and
                platform economics are different things. This page covers only
                your business costs.
              </p>
            </div>
          </div>

          {/* Right Column: 5 Records with Connecting Lines */}
          <div className="flex flex-col gap-3">
            {records.map((item, idx) => (
              <div
                key={item.num}
                className={`relative flex items-center gap-4 rounded-2xl p-5 transition-all duration-300 ${
                  item.highlight
                    ? "bg-[#09352A] ring-2 ring-[#10B981] shadow-lg"
                    : "bg-white/5 border border-white/10 hover:bg-white/[0.08]"
                }`}
              >
                {/* Number Circle */}
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-['Space_Grotesk'] text-base font-semibold ${
                    item.highlight
                      ? "bg-[#10B981] text-white"
                      : "bg-white/10 text-blue-200"
                  }`}
                >
                  {item.num}
                </div>

                {/* Details */}
                <div className="flex-1">
                  <h3 className="font-['Space_Grotesk'] text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 font-['Inter'] text-sm text-[#BFDBFE]/80">
                    {item.description}
                  </p>
                </div>

                {/* Badge */}
                <span
                  className={`shrink-0 rounded-full px-3 py-1 font-['Inter'] text-xs font-semibold ${
                    item.highlight
                      ? "bg-[#10B981]/20 text-[#34D399]"
                      : item.num === 5
                      ? "bg-amber-500/20 text-amber-300"
                      : "bg-blue-500/20 text-blue-300"
                  }`}
                >
                  {item.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
