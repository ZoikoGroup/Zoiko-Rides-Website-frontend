"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Users, FileText, Receipt, HelpCircle, Contact, Headphones } from "lucide-react";

const tasks = [
  {
    title: "People & delegates",
    description: "Manage travelers, roles and who can book for whom.",
    icon: Users,
    href: "/business-people-delegates",
  },
  {
    title: "Policies & approvals",
    description: "Define travel policies and approval steps.",
    icon: FileText,
    href: "/policies-approvals",
  },
  {
    title: "Costs, billing & reporting",
    description: "Set up billing and track spending.",
    icon: Receipt,
    href: "/cost-billing-reporting",
  },
];

export default function RelatedTasksSection() {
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
      id="related-tasks"
      ref={sectionRef}
      className={`w-full bg-white px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-8">
        {/* Header */}
        <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
          Related tasks
        </h2>

        {/* 3 Related Task Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {tasks.map((task, idx) => {
            const Icon = task.icon;
            return (
              <Link
                key={task.title}
                href={task.href}
                className={`group flex flex-col rounded-[20px] border border-[#E5E7EB] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BFDBFE] hover:shadow-md ${
                  visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
                style={{
                  transitionDelay: visible ? `${idx * 80}ms` : "0ms",
                }}
              >
                {/* Icon */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F1F5F9] transition-colors duration-300 group-hover:bg-[#EFF6FF]">
                  <Icon className="h-5 w-5 text-[#2563EB]" strokeWidth={1.8} />
                </div>

                {/* Title */}
                <h3 className="mt-4 font-['Space_Grotesk'] text-lg font-bold leading-7 text-[#0B1528]">
                  {task.title}
                </h3>

                {/* Description */}
                <p className="mt-2 font-['Inter'] text-sm font-normal leading-6 text-[#475569]">
                  {task.description}
                </p>
              </Link>
            );
          })}
        </div>

        {/* Support Callout Banner */}
        <div className="flex flex-col items-center justify-between gap-5 rounded-[20px] bg-[#F8FAFC] p-6 border border-[#E5E7EB] sm:flex-row sm:p-7">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm">
              <Headphones className="h-6 w-6 text-[#2563EB]" strokeWidth={1.8} />
            </div>

            <p className="font-['Inter'] text-base text-[#0B1528]">
              <span className="font-bold">Can&apos;t find what you need?</span>{" "}
              Business support can help with setting up your account.
            </p>
          </div>

          <Link
            href="/business-support"
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-[#2563EB] px-6 py-3 font-['Inter'] text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-md"
          >
            Contact Business support
          </Link>
        </div>
      </div>
    </section>
  );
}
