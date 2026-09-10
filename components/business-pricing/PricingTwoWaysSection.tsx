"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function PricingTwoWaysSection() {
  return (
    <section className="py-20 bg-[#F7F8F9] border-t border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase">
              READY TO MOVE FORWARD?
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-tight">
              Two ways to continue
            </h2>
          </div>

          {/* 2 Large Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Card 1: New to Zoiko for Business? (Highlighted) */}
            <div className="relative p-7 bg-white rounded-[20px] outline outline-1 outline-offset-[-1px] outline-[#245DFF] shadow-[0px_20px_50px_-30px_rgba(36,87,255,0.35)] flex flex-col justify-between items-start gap-6">
              <div className="w-full flex flex-col gap-6">
                <div className="relative w-full h-[240px] sm:h-[260px] rounded-[20px] overflow-hidden">
                  <Image
                    src="/images/business-pricing/image (2).png"
                    alt="New to Zoiko for Business"
                    fill
                    className="object-cover object-center rounded-[20px]"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>

                <div className="flex flex-col justify-start items-start gap-2">
                  <h3 className="text-lg font-bold text-[#0B1528] font-heading leading-6">
                    New to Zoiko for Business?
                  </h3>
                  <p className="text-sm font-normal text-[#64748B] font-sans leading-relaxed">
                    Create a business account to start the setup process — we&apos;ll tell you
                    what&apos;s needed for your organization.
                  </p>
                </div>
              </div>

              <Link
                href="/create-business-account"
                className="w-full py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-[999px] text-base font-semibold font-heading text-center transition-all duration-200 shadow-sm"
              >
                Create Business Account
              </Link>
            </div>

            {/* Card 2: Already have negotiated rates or an account? */}
            <div className="p-7 bg-white rounded-[20px] outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] flex flex-col justify-between items-start gap-6 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-full flex flex-col gap-6">
                <div className="relative w-full h-[240px] sm:h-[260px] rounded-[20px] overflow-hidden">
                  <Image
                    src="/images/business-pricing/image (1).png"
                    alt="Already have business account"
                    fill
                    className="object-cover object-center rounded-[20px]"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>

                <div className="flex flex-col justify-start items-start gap-2">
                  <h3 className="text-lg font-bold text-[#0B1528] font-heading leading-6">
                    Already have negotiated rates or an account?
                  </h3>
                  <p className="text-sm font-normal text-[#64748B] font-sans leading-relaxed">
                    Your actual billing, statements and negotiated terms live in your account — not
                    on this public page.
                  </p>
                </div>
              </div>

              <Link
                href="/business/sign-in"
                className="w-full py-3.5 bg-transparent hover:bg-slate-50 text-[#0B1528] rounded-[999px] outline outline-1 outline-offset-[-1px] outline-[#0B1528] text-base font-semibold font-heading text-center transition-all duration-200"
              >
                Business sign in
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
