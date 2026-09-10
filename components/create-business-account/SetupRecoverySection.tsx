"use client";

import Link from "next/link";
import { CircleDot, CircleAlert, Lock, TriangleAlert } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function SetupRecoverySection() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal>
          {/* Header */}
          <div className="mb-12">
            <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase">
              IF SOMETHING NEEDS FIXING
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-tight">
              Recovery, without losing your progress
            </h2>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Card 1: A field needs correction */}
            <div className="p-6 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-slate-200 flex items-start gap-4 shadow-xs">
              <div className="text-[#245DFF] shrink-0 mt-0.5">
                <CircleDot className="w-5 h-5 stroke-[2]" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-sm font-bold text-[#0B1528] font-heading leading-5">
                  A field needs correction
                </h3>
                <p className="text-xs font-normal text-[#64748B] font-sans leading-relaxed">
                  We highlight exactly what to fix — everything else you entered stays in place.
                </p>
              </div>
            </div>

            {/* Card 2: Possible duplicate organization */}
            <div className="p-6 bg-[#FFF9EE] rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#FDE68A] flex items-start gap-4 shadow-xs">
              <div className="text-[#D97706] shrink-0 mt-0.5">
                <CircleAlert className="w-5 h-5 stroke-[2]" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-sm font-bold text-[#0B1528] font-heading leading-5">
                  Possible duplicate organization
                </h3>
                <p className="text-xs font-normal text-[#64748B] font-sans leading-relaxed">
                  We never auto-merge — you&apos;ll choose how to resolve it, with help if needed.
                </p>
              </div>
            </div>

            {/* Card 3: Your session expired */}
            <div className="p-6 bg-[#FFF9EE] rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#FDE68A] flex items-start gap-4 shadow-xs">
              <div className="text-[#D97706] shrink-0 mt-0.5">
                <Lock className="w-5 h-5 stroke-[2]" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-sm font-bold text-[#0B1528] font-heading leading-5">
                  Your session expired
                </h3>
                <p className="text-xs font-normal text-[#64748B] font-sans leading-relaxed">
                  Sign in again — your entered details are protected, not exposed.
                </p>
              </div>
            </div>

            {/* Card 4: Submission status unclear */}
            <div className="p-6 bg-[#FEF2F2] rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#FECACA] flex items-start gap-4 shadow-xs">
              <div className="text-[#DC2626] shrink-0 mt-0.5">
                <TriangleAlert className="w-5 h-5 stroke-[2]" />
              </div>
              <div className="flex flex-col gap-1.5 flex-1">
                <h3 className="text-sm font-bold text-[#0B1528] font-heading leading-5">
                  Submission status unclear
                </h3>
                <p className="text-xs font-normal text-[#64748B] font-sans leading-relaxed">
                  We check what actually happened before letting you try again — never a duplicate
                  account.
                </p>
                <Link
                  href="/contact"
                  className="text-xs font-bold font-heading text-[#245DFF] hover:underline inline-flex items-center gap-1 mt-1"
                >
                  Get help →
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
