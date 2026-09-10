"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function BusinessFinalCtaSection() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative rounded-3xl overflow-hidden py-16 px-6 sm:px-12 text-center bg-[#070E1E] shadow-2xl">
            {/* Background Image with Dark Blue Overlay */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/images/business-overview/Gradient (1).png"
                alt="Set up your organization"
                fill
                className="object-cover object-center "
              />
              <div className="absolute inset-0 " />
            </div>

            <div className="relative z-10 mx-auto max-w-2xl flex flex-col items-center gap-3.5">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-heading leading-10">
                Ready to set up your organization?
              </h2>

              <p className="text-base font-normal text-[#93C5FD] font-sans">
                Create a business account, or sign in if you&apos;re already set up.
              </p>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href="/create-business-account"
                  className="px-6 py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-[999px] text-base font-semibold font-heading transition-all duration-200 outline outline-1 outline-offset-[-1px] outline-transparent shadow-sm"
                >
                  Create Business Account
                </Link>

                <Link
                  href="/business/sign-in"
                  className="px-6 py-3.5 bg-transparent hover:bg-white/10 text-white rounded-[999px] outline outline-1 outline-offset-[-1px] outline-white/50 text-base font-semibold font-heading transition-colors"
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
