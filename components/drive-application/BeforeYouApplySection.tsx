"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const PHASES = [
  {
    step: "1",
    title: "Review Requirements",
    description:
      "Understand what your approved market requires for driver eligibility, documents, and compliance.",
  },
  {
    step: "2",
    title: "Complete Application",
    description:
      "Provide identity information, personal details, and any required policy information through our secure form.",
  },
  {
    step: "3",
    title: "Verification & Evidence",
    description:
      "Upload license, compliance documents, vehicle information, and complete any required identity verification checks.",
  },
  {
    step: "4",
    title: "Follow Status",
    description:
      "Submit your application and monitor authoritative status updates. Eligibility and readiness are determined separately.",
  },
];

export function BeforeYouApplySection() {
  return (
    <section className="bg-white py-16 sm:py-24 overflow-hidden border-b border-stone-200/60">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36 flex flex-col gap-12">
        {/* Header */}
        <ScrollReveal className="flex flex-col items-center text-center gap-3">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-900 leading-tight">
            Before you apply
          </h2>
          <p className="text-slate-600 text-base sm:text-lg font-normal font-sans">
            The application process follows four conceptual phases. Here&apos;s what to expect.
          </p>
        </ScrollReveal>

        {/* 4 Phase Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PHASES.map((phase, idx) => (
            <ScrollReveal key={phase.step} delay={idx * 0.06} className="h-full">
              <div className="h-full p-8 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-200 hover:outline-blue-600 hover:shadow-md transition-all duration-200 flex flex-col items-center text-center gap-3">
                <div className="size-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold font-sans shadow-sm shrink-0">
                  {phase.step}
                </div>

                <h3 className="text-zinc-900 text-lg font-bold font-heading pt-2">
                  {phase.title}
                </h3>

                <p className="text-slate-600 text-sm font-normal font-sans leading-relaxed">
                  {phase.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Requirements Callout Card */}
        <ScrollReveal delay={0.15}>
          <div className="p-8 sm:p-10 bg-white rounded-2xl outline outline-2 outline-offset-[-2px] outline-blue-600 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xs">
            <div className="flex-1 flex flex-col justify-start items-start gap-3">
              <h3 className="text-zinc-900 text-xl sm:text-2xl font-bold font-heading">
                Review Current Requirements
              </h3>
              <p className="text-slate-600 text-base font-normal font-sans leading-relaxed max-w-2xl">
                Requirements can vary by your approved market and application path. Before you
                start your application, review the exact documents and eligibility criteria
                for your location.
              </p>
              <Link
                href="/driver-requirements"
                className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 font-semibold font-sans text-base pt-1 group"
              >
                <span>View Requirements</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>

            <div className="relative w-full max-w-[200px] aspect-[200/150] rounded-2xl overflow-hidden bg-slate-50 shrink-0 shadow-sm">
              <Image
                src="/images/drive-application/Requirements documentation.png"
                alt="Review driver requirements documentation"
                fill
                className="object-cover"
                sizes="200px"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
