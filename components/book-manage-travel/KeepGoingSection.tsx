"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const tasks = [
  {
    title: "Scheduled travel",
    description: "Recurring and future rides.",
    href: "/business-scheduled-travel",
  },
  {
    title: "People & delegates",
    description: "Who can book for whom.",
    href: "/business-people-delegates",
  },
  {
    title: "Costs, billing & reporting",
    description: "Statements, cost centers and reports.",
    href: "/cost-billing-reporting",
  },
  {
    title: "Safety & accessibility",
    description: "Assistance needs and ride safety.",
    href: "/business-safety-accessibility",
  },
];

export default function KeepGoingSection() {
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
      className={`w-full bg-[#F5F5F7] px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1160px]">
        {/* Header */}
        <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
          Keep going
        </h2>

        {/* 4 Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tasks.map((task, idx) => (
            <Link
              key={idx}
              href={task.href}
              className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB] hover:shadow-md"
            >
              <div>
                <h3 className="font-['Space_Grotesk'] text-lg font-bold leading-7 text-[#0B1528] group-hover:text-[#2563EB] transition-colors">
                  {task.title}
                </h3>
                <p className="mt-2 font-['Inter'] text-sm font-normal leading-5 text-[#334155]">
                  {task.description}
                </p>
              </div>

              <div className="mt-6 flex items-center font-['Inter'] text-xs font-semibold text-[#2563EB] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <span>Explore</span>
                <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
