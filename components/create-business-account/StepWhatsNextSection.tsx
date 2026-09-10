"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function StepWhatsNextSection() {
  return (
    <section className="relative overflow-hidden py-20 bg-[#0B111E] text-white">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Information and Action */}
            <div className="lg:col-span-6 flex flex-col justify-start items-start gap-5">
              <div className="text-xs font-semibold tracking-tight text-[#60A5FA] font-heading uppercase">
                STEP 9 · WHAT&apos;S NEXT
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-heading leading-tight">
                You&apos;re set up — here&apos;s where to go
              </h2>

              <p className="text-sm font-normal text-[#94A3B8] font-sans leading-relaxed max-w-lg">
                Depending on your account&apos;s actual state, you&apos;ll be routed to authorized
                organization setup, Business sign in, or Support — never dropped into booking,
                billing or admin screens you haven&apos;t been authorized for.
              </p>

              <div className="pt-2">
                <Link
                  href="/business/sign-in"
                  className="inline-flex px-8 py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-[999px] text-base font-semibold font-heading transition-all duration-200 shadow-sm"
                >
                  Go to my setup
                </Link>
              </div>
            </div>

            {/* Right Column: Overlay Image */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[511px] h-[300px] sm:h-[340px] rounded-[20px] overflow-hidden shadow-2xl border border-slate-700/60">
                <Image
                  src="/images/create-business-account/Overlay+Border+OverlayBlur.png"
                  alt="Zoiko Business Setup Outcome"
                  fill
                  className="object-cover object-center rounded-[20px]"
                  sizes="(max-width: 1024px) 100vw, 511px"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
