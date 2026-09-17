"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, AlertCircle, Info } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function MessageReceivedStatusSection() {
  return (
    <section id="confirmation-section" className="relative w-full overflow-hidden bg-gray-950 py-20 sm:py-24 lg:py-28">
      {/* Background Image Texture */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/contact/A support specialist.png"
          alt="Support specialists at work"
          fill
          className="object-cover object-center "
          sizes="100vw"
        />
        {/* Dark Tint & Blur Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/90 via-gray-950/80 to-gray-950/90 backdrop-blur-[2px]" />
      </div>

      {/* Floating Cards Container */}
      <ScrollReveal className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center gap-8 px-6 sm:px-10 lg:flex-row lg:items-center lg:gap-10 lg:px-36">
        {/* Left Card: Confirmation Received */}
        <div className="flex w-full max-w-[480px] flex-1 flex-col items-center gap-3.5 rounded-[20px] bg-white p-7 text-center shadow-2xl sm:p-9">
          {/* Success Check Icon */}
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <Check className="h-6 w-6 stroke-[2.5]" />
          </div>

          <h3 className="pt-1 font-['Space_Grotesk'] text-xl font-bold text-zinc-900 sm:text-2xl">
            Your message was received
          </h3>

          <p className="max-w-[400px] font-['Inter'] text-xs font-normal leading-5 text-gray-600 sm:text-sm">
            This confirmation only appears once our system has actually accepted your request — we won&apos;t claim it&apos;s been assigned or answered until that&apos;s true.
          </p>

          {/* Reference & Status Pill */}
          <div className="mt-1 flex w-full flex-wrap items-center justify-center gap-1.5 rounded-[10px] bg-stone-100 px-4 py-2.5 font-['Inter'] text-xs text-gray-600">
            <span>Reference</span>
            <span className="font-['Space_Grotesk'] font-bold text-zinc-900">
              ZR-MSG-•••719
            </span>
            <span>· Status:</span>
            <span className="font-['Space_Grotesk'] font-bold text-zinc-900">
              Received
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex w-full flex-wrap items-center justify-center gap-3 pt-3">
            <Link
              href="#fast-paths"
              className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-5 py-2.5 font-['Inter'] text-xs font-semibold text-zinc-900 shadow-2xs transition hover:bg-stone-50 active:scale-95"
            >
              Back to support paths
            </Link>
            <button
              type="button"
              onClick={() => alert("Tracking request details for ZR-MSG-•••719")}
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-5 py-2.5 font-['Inter'] text-xs font-semibold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-500 active:scale-95 cursor-pointer"
            >
              Track this request
            </button>
          </div>
        </div>

        {/* Right Card: Channel Fallback & Transparency Notice */}
        <div className="flex w-full max-w-[440px] flex-1 flex-col justify-between gap-4 rounded-[20px] bg-white p-6 shadow-2xl sm:p-7">
          <div className="flex flex-col gap-2.5">
            {/* Alert Header */}
            <div className="flex items-center gap-2.5">
              <div className="flex h-5 w-5 items-center justify-center  text-amber-600">
                <Info className="h-3.5 w-3.5" />
              </div>
              <h4 className="font-['Space_Grotesk'] text-sm font-bold text-zinc-900">
                If a channel is ever unavailable
              </h4>
            </div>

            <p className="font-['Inter'] text-xs font-normal leading-5 text-gray-600">
              We&apos;ll say so plainly and point you to a working alternative — we never switch you to a different channel silently, or accept a message we can&apos;t actually deliver.
            </p>
          </div>

          {/* Fallback Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Link
              href="#message-form"
              className="inline-flex items-center justify-center rounded-full border border-stone-200 bg-white px-4 py-2 font-['Inter'] text-xs font-semibold text-zinc-900 shadow-2xs transition hover:border-zinc-300 hover:bg-stone-50 active:scale-95"
            >
              See channel status
            </Link>
            <Link
              href="#fast-paths"
              className="inline-flex items-center justify-center rounded-full border border-stone-200 bg-white px-4 py-2 font-['Inter'] text-xs font-semibold text-zinc-900 shadow-2xs transition hover:border-zinc-300 hover:bg-stone-50 active:scale-95"
            >
              Try a specialist path
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
