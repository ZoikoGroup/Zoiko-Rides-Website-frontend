"use client";

import Link from "next/link";
import { UserRound, Car, FileCheck2, ShieldCheck, ChevronRight } from "lucide-react";

interface OtherResource {
  icon: typeof UserRound;
  title: string;
  description: string;
  href: string;
}

const OTHER_RESOURCES: OtherResource[] = [
  {
    icon: UserRound,
    title: "Guest travel",
    description: "Book for people outside your roster",
    href: "/business-guest-travel",
  },
  {
    icon: Car,
    title: "Book & manage travel",
    description: "Booking, changes and trip records",
    href: "/book-manage-travel",
  },
  {
    icon: FileCheck2,
    title: "Policies & approvals",
    description: "Travel rules that apply to every booking",
    href: "/business-solutions",
  },
  {
    icon: ShieldCheck,
    title: "Safety & accessibility",
    description: "Duty of care and accessible travel",
    href: "/business-safety-accessibility",
  },
];

export default function OtherBusinessResourcesSection() {
  return (
    <section className="w-full bg-white px-5 py-16 sm:px-8 md:px-12 lg:px-20 lg:py-20 xl:px-36">
      <div className="mx-auto max-w-[1240px]">
        {/* Section Heading */}
        <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
          Other business resources
        </h2>

        {/* Resources List */}
        <div className="mt-8 flex flex-col divide-y divide-gray-100 border-t border-b border-gray-100">
          {OTHER_RESOURCES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link
                key={idx}
                href={item.href}
                className="group flex items-center justify-between py-6 transition-colors hover:bg-slate-50/60 sm:px-3"
              >
                <div className="flex items-center gap-4 sm:gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-[#2563EB] transition-colors group-hover:bg-blue-50">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-['Space_Grotesk'] text-lg font-semibold text-[#0B1528] transition-colors group-hover:text-[#2563EB] sm:text-xl">
                      {item.title}
                    </span>
                    <span className="mt-0.5 font-['Inter'] text-sm text-[#475569] sm:text-base">
                      {item.description}
                    </span>
                  </div>
                </div>

                <div className="text-gray-400 transition-transform group-hover:translate-x-1 group-hover:text-[#2563EB]">
                  <ChevronRight className="h-5 w-5" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
