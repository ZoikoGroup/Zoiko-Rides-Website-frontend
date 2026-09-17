"use client";

import Link from "next/link";
import { AlertCircle, TriangleAlert } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export default function EmergencyCheckSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1360px] flex-col gap-6 px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex max-w-[820px] flex-col items-start gap-2.5">
          <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-tight text-yellow-500">
            FIRST, ONE QUICK CHECK
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl md:text-[40px]">
            Is this an emergency, or a general issue?
          </h2>
          <p className="font-['Inter'] text-base font-normal leading-relaxed text-zinc-600">
            This decides where your report goes — urgent safety never waits behind general support.
          </p>
        </div>

        {/* 2 Decision Pathway Cards */}
        <div className="grid w-full grid-cols-1 gap-6 pt-3 lg:grid-cols-2">
          {/* Pathway 1: Urgent Safety */}
          <div className="flex flex-col justify-between gap-6 rounded-[20px] border border-yellow-500/40 bg-linear-to-r from-orange-950 to-gray-900 p-7 shadow-md sm:p-8">
            <div className="flex flex-col gap-3">
              <span className="font-['Inter'] text-xs font-bold uppercase tracking-tight text-yellow-500">
                IMMEDIATE DANGER OR URGENT SAFETY
              </span>
              <h3 className="font-['Space_Grotesk'] text-xl font-bold text-white sm:text-2xl">
                Go to Rider / Driver Safety
              </h3>
              <p className="font-['Inter'] text-sm font-normal leading-6 text-neutral-300">
                Exits this flow immediately and routes to the approved Safety path with priority handling — for anything urgent, ongoing, or unsafe right now.
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/rider-safety"
                className="inline-flex w-full items-center justify-center rounded-full bg-yellow-500 px-6 py-3.5 font-['Inter'] text-base font-bold text-orange-950 shadow-md transition-all duration-150 hover:bg-yellow-400 active:scale-98"
              >
                Open Safety / SOS now
              </Link>
            </div>
          </div>

          {/* Pathway 2: General Report */}
          <div className="flex flex-col justify-between gap-6 rounded-[20px] border border-gray-800 bg-gray-900 p-7 shadow-md sm:p-8">
            <div className="flex flex-col gap-3">
              <span className="font-['Inter'] text-xs font-bold uppercase tracking-tight text-blue-400">
                NON-EMERGENCY / ALREADY RESOLVED
              </span>
              <h3 className="font-['Space_Grotesk'] text-xl font-bold text-white sm:text-2xl">
                Continue to Report an Issue
              </h3>
              <p className="font-['Inter'] text-sm font-normal leading-6 text-neutral-300">
                For lost items, fare questions, service problems, accessibility concerns, cancellations or community-guideline reports — nothing urgent or in progress.
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="#seven-topics"
                className="inline-flex w-full items-center justify-center rounded-full bg-blue-600 px-6 py-3.5 font-['Inter'] text-base font-bold text-white shadow-md transition-all duration-150 hover:bg-blue-500 active:scale-98"
              >
                Continue below
              </Link>
            </div>
          </div>
        </div>

        {/* Disclaimer Notice Banner */}
        <div className="mt-2 flex items-center gap-3 rounded-[10px] border border-yellow-500/30 bg-orange-100 p-4">
          <TriangleAlert className="h-4 w-4 shrink-0 text-yellow-700" />
          <p className="font-['Inter'] text-xs font-normal leading-5 text-yellow-800">
            Report an issue never becomes the safety-critical ingress. You&apos;re never asked to self-classify legal or internal severity categories.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
