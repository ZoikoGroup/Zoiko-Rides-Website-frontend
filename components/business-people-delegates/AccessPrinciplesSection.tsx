"use client";

import { KeyRound, FileText, EyeOff, Target, FileCheck2, Lock } from "lucide-react";

interface PrincipleItem {
  icon: typeof KeyRound;
  title: string;
  description: string;
}

const PRINCIPLES: PrincipleItem[] = [
  {
    icon: Target,
    title: "Least privilege",
    description:
      "Give each person only the access their travel tasks need. Widen it only when there’s a reason.",
  },
  {
    icon: FileCheck2,
    title: "Changes leave a record",
    description:
      "Role and delegation changes go through governed workflows that keep audit evidence. Logs aren’t shown publicly.",
  },
  {
    icon: Lock,
    title: "Privacy comes first",
    description:
      "No one’s name or membership is shown on public pages. Removing access isn’t the same as deleting records.",
  },
];

export default function AccessPrinciplesSection() {
  return (
    <section className="w-full bg-[#F6F4EE] px-5 py-16 sm:px-8 md:px-12 lg:px-20 lg:py-20 xl:px-36">
      <div className="mx-auto max-w-[1240px]">
        {/* Header */}
        <div className="max-w-[640px]">
          <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
            Principles behind every access<br className="hidden sm:inline" /> decision
          </h2>
        </div>

        {/* 3 Principle Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PRINCIPLES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex flex-col justify-start rounded-2xl border border-gray-200/80 bg-white p-7 shadow-xs transition-shadow duration-200 hover:shadow-md"
              >
                {/* Icon Container */}
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-[#2563EB]">
                  <Icon className="h-5 w-5" />
                </div>

                {/* Title */}
                <h3 className="mt-5 font-['Space_Grotesk'] text-xl font-semibold leading-tight text-[#0B1528]">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-3 font-['Inter'] text-sm leading-6 text-[#475569] sm:text-base">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
