"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function PricingFinalCtaSection() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl bg-[#0B1320] text-white px-6 sm:px-12 py-16 flex flex-col items-center justify-center text-center shadow-2xl border border-slate-800">
            {/* Background Graphic */}
            <div className="absolute inset-0 pointer-events-none">
              <Image
                src="/images/business-pricing/Gradient (2).png"
                alt=""
                fill
                className="object-cover object-center "
              />
              <div className="absolute inset-0 " />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-2xl flex flex-col items-center">
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white leading-tight">
                Ready to set up business travel?
              </h2>

              <p className="mt-3 text-base font-normal text-[#94A3B8] font-sans">
                Create a business account to get started, or sign in if you&apos;re already set up.
              </p>

              <div className="mt-8 flex flex-wrap justify-center items-center gap-3.5">
                <Link
                  href="/create-business-account"
                  className="px-6 py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-[999px] text-base font-semibold font-heading transition-all duration-200 outline outline-1 outline-offset-[-1px] outline-transparent shadow-sm"
                >
                  Create Business Account
                </Link>

                <Link
                  href="/business/sign-in"
                  className="px-6 py-3.5 bg-transparent hover:bg-white/10 text-white rounded-[999px] outline outline-1 outline-offset-[-1px] outline-white/50 text-base font-semibold font-heading transition-all duration-200"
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
