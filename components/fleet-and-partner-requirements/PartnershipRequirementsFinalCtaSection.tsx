"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function PartnershipRequirementsFinalCtaSection() {
  return (
    <section className="relative w-full overflow-hidden bg-zinc-950 py-20 sm:py-24 md:py-28">
      {/* Background Image Overlay */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/fleet-and-partner-requirements/Final CTA.png"
          alt="Explore Partnership"
          fill
          className="object-cover "
        />
        <div className="absolute inset-0 " />
      </div>

      
      <ScrollReveal className="relative mx-auto flex w-full max-w-[1160px] flex-col items-center gap-8 px-6 text-center sm:px-10 lg:px-16">

        <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-white sm:text-4xl md:text-4xl">
          Ready to explore partnership?
        </h2>

        <p className="max-w-[620px] font-sans text-base leading-relaxed text-slate-200 sm:text-xm">
          Submit an enquiry to learn more about our partnership programs and how Zoiko can support your operations.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/fleet-enquiries"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-8 py-4 font-sans text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0"
          >
            Start an enquiry
          </Link>
          <Link
            href="#models"
            className="inline-flex items-center justify-center rounded-lg border-2 border-white bg-transparent px-8 py-3.5 font-sans text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:translate-y-0"
          >
            Learn more about models
          </Link>
        </div>
            </ScrollReveal>
    </section>
  );
}
