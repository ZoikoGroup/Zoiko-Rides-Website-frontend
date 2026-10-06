"use client";

import { useEffect, useRef, useState } from "react";
import { Info } from "lucide-react";

const labels = [
  {
    badge: "Current",
    badgeStyle: "bg-emerald-100 text-emerald-800",
    description: "Matches the product and policy today.",
  },
  {
    badge: "Limited",
    badgeStyle: "bg-blue-100 text-blue-800",
    description: "Applies only in some markets or setups.",
  },
  {
    badge: "Stale",
    badgeStyle: "bg-amber-100 text-amber-800",
    description: "Being reviewed. Check the linked current source.",
  },
  {
    badge: "Superseded",
    badgeStyle: "bg-gray-100 text-gray-700",
    description: "Replaced. Kept for reference only.",
  },
  {
    badge: "Unavailable",
    badgeStyle: "bg-gray-100 text-gray-500",
    description: "Can’t be shown right now.",
  },
  {
    badge: "Sign-in required",
    badgeStyle: "bg-[#0B1528] text-white",
    description: "Opens in your signed-in finance tools.",
  },
];

export default function ResourceLabelsSection() {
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
      ref={sectionRef}
      className={`w-full bg-white px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1160px]">
        {/* Header */}
        <div className="flex flex-col items-start">
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
            How to read resource labels
          </h2>
          <p className="mt-3 max-w-[600px] font-['Inter'] text-base leading-7 text-[#334155]">
            Every resource here shows its status, so you know whether to rely
            on it.
          </p>
        </div>

        {/* Labels Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {labels.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-gray-50/50 p-4 transition-all duration-200 hover:border-gray-300 hover:bg-white hover:shadow-sm"
            >
              <div
                className={`min-w-[100px] text-center rounded-full px-3 py-1 font-['Inter'] text-xs font-semibold ${item.badgeStyle}`}
              >
                {item.badge}
              </div>
              <p className="font-['Inter'] text-sm leading-5 text-[#334155]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Refresh Notice Box */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-blue-100 bg-[#F0F7FF] p-4 text-[#1E3A8A] sm:p-5">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
          <p className="font-['Inter'] text-sm leading-6 text-[#1E3A8A] sm:text-base">
            Reports in your account show when their data was last refreshed.
            Always check the date before comparing figures.
          </p>
        </div>
      </div>
    </section>
  );
}
