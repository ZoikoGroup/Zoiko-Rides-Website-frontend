"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Sliders, Building2, Receipt, BarChart3, ArrowRight, Clock, FileText } from "lucide-react";

const tools = [
  {
    title: "Cost centers & budgets",
    description: "Set up how costs are allocated and monitored.",
    icon: Clock,
    href: "/create-business-account",
  },
  {
    title: "Billing entities",
    description: "The organization details used for billing.",
    icon: Building2,
    href: "/create-business-account",
  },
  {
    title: "Billing & statements",
    description: "Find statements and billing documents.",
    icon: FileText,
    href: "/create-business-account",
  },
  {
    title: "Reports",
    description: "Trip activity and spend analysis.",
    icon: BarChart3,
    href: "/create-business-account",
  },
];

export default function FinanceToolsSection() {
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
      id="finance-tools"
      ref={sectionRef}
      className={`w-full scroll-mt-20 bg-white px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1160px]">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
              Go to your finance tools
            </h2>
          </div>
          <p className="max-w-[420px] font-['Inter'] text-base leading-7 text-[#334155]">
            Your organization’s real figures live in these signed-in areas.
            Nothing on this page changes them.
          </p>
        </div>

        {/* 4 Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link
                key={idx}
                href={item.href}
                className="group flex flex-col justify-between rounded-[20px] border border-gray-200 bg-[#F8FAFC] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB] hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-5 font-['Space_Grotesk'] text-lg font-bold leading-7 text-[#0B1528] group-hover:text-[#2563EB] transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-2 font-['Inter'] text-sm leading-5 text-[#334155]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center font-['Inter'] text-xs font-semibold text-[#2563EB] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <span>Open tools</span>
                  <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
