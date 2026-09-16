"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function DriverAccountFinalCtaSection() {
  return (
    <section className="relative w-full overflow-hidden bg-zinc-900 py-20 sm:py-24">
      {/* Background Image */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/driver-resources-account/Complementary - Section 18_ Final CTA (2).png"
          alt="Ready for your next step?"
          fill
          className="object-cover opacity-60"
        />
      </div>

      
      <ScrollReveal className="relative mx-auto flex w-full max-w-[1160px] flex-col items-center gap-6 px-6 text-center sm:px-10">

        <h2 className="font-['Space_Grotesk'] text-3xl font-bold text-white sm:text-4xl md:text-5xl">
          Ready for your next step?
        </h2>

        <p className="max-w-[600px] font-sans text-base font-normal text-slate-200 sm:text-lg">
          Open your driver account to see your personal status and take action.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/drive-application"
            className="inline-flex min-w-[200px] items-center justify-center rounded-lg bg-blue-600 px-8 py-4 font-sans text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
          >
            Open your driver account
          </Link>
          <Link
            href="/drive/support"
            className="inline-flex min-w-[200px] items-center justify-center rounded-lg border-2 border-white bg-transparent px-8 py-3.5 font-sans text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#0A1128] active:translate-y-0"
          >
            Get account help
          </Link>
        </div>
            </ScrollReveal>
    </section>
  );
}
