"use client";

import Link from "next/link";
import { BookOpen, FileCheck2, Bell, ArrowRight } from "lucide-react";

interface WayItem {
  icon: typeof BookOpen;
  title: string;
  description: string;
  href: string;
}

const WAYS: WayItem[] = [
  {
    icon: BookOpen,
    title: "Learn how partnership works",
    description: "Models, readiness areas and onboarding stages.",
    href: "/fleets-and-transport-partners",
  },
  {
    icon: FileCheck2,
    title: "Start application",
    description: "Where applications are open in your market.",
    href: "/fleet-start-application",
  },
  {
    icon: Bell,
    title: "Notify me",
    description: "Hear if partner intake opens in your market.",
    href: "/contact",
  },
];

export default function OtherWaysToGetStartedSection() {
  return (
    <section className="w-full bg-[#F8FAFC] px-5 py-16 sm:px-8 md:px-12 lg:px-20 lg:py-20 xl:px-36">
      <div className="mx-auto max-w-[1240px]">
        {/* Header */}
        <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
          Other ways to get started
        </h2>

        {/* 3 Cards */}
        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
          {WAYS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link
                key={idx}
                href={item.href}
                className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 font-['Space_Grotesk'] text-lg font-bold text-[#0B1528] transition-colors group-hover:text-[#2563EB] sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-2 font-['Inter'] text-sm leading-6 text-[#475569]">
                    {item.description}
                  </p>
                </div>

                
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
