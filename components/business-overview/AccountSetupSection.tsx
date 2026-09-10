"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function AccountSetupSection() {
  return (
    <section className="py-20 bg-white border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Header */}
          <div className="mb-12">
            <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase">
              GET STARTED
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-10">
              How account setup works
            </h2>
            <p className="mt-3 text-base font-normal text-[#64748B] font-sans max-w-2xl">
              Your business account is an organization-scoped environment — contract, policy and billing
              boundaries belong to your organization, not to any one traveler.
            </p>
          </div>

          {/* 2 Action Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: New to Zoiko */}
            <div className="p-7 rounded-[20px] outline outline-1 outline-offset-[-1px] outline-[#245DFF] shadow-[0px_20px_50px_-30px_rgba(36,87,255,0.35)] bg-white flex flex-col justify-between items-start gap-4">
              <div className="flex flex-col justify-start items-start gap-2">
                <h3 className="text-2xl font-bold text-[#0B1528] font-heading leading-6">
                  New to Zoiko for Business?
                </h3>
                <p className="text-sm font-normal text-[#64748B] font-sans leading-5">
                  Create a business account to start setting up your organization. Availability may be
                  self-service or contact-assisted depending on your market.
                </p>
              </div>

              <div className="w-full pt-4">
                <Link
                  href="/create-business-account"
                  className="w-full py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-[999px] text-base font-semibold font-heading text-center transition-all duration-200 shadow-sm"
                >
                  Create Business Account
                </Link>
              </div>
            </div>

            {/* Card 2: Already have business access */}
            <div className="p-7 rounded-[20px] outline outline-1 outline-offset-[-1px] outline-[#E5E7EB] bg-white flex flex-col justify-between items-start gap-4">
              <div className="flex flex-col justify-start items-start gap-2">
                <h3 className="text-2xl font-bold text-[#0B1528] font-heading leading-6">
                  Already have business access?
                </h3>
                <p className="text-sm font-normal text-[#64748B] font-sans leading-5">
                  Sign in to your existing Zoiko for Business account to continue managing travel for
                  your organization.
                </p>
              </div>

              <div className="w-full pt-4">
                <Link
                  href="/business/sign-in"
                  className="w-full px-6 py-3.5 bg-transparent hover:bg-slate-100 text-[#0B1528] rounded-[999px] outline outline-1 outline-offset-[-1px] outline-[#0B1528] text-base font-semibold font-heading inline-flex justify-center items-center transition-colors"
                >
                  Business sign in
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
