"use client";

import Image from "next/image";
import Link from "next/link";
import { Info } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function BookTeamAndGuestSection() {
  return (
    <section className="bg-white">
      {/* Row 1: Book for your team */}
      <div id="book-team" className="py-16 lg:py-20 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              {/* Left Column: Content */}
              <div className="lg:col-span-7 flex flex-col justify-start items-start gap-3.5">
                <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase">
                  ARRANGE RIDES · EMPLOYEES &amp; TEAMS
                </div>

                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-10">
                  Book for your team
                </h2>

                <p className="text-base font-normal text-[#64748B] font-sans leading-6">
                  Authorized business users can arrange rides for employees and other authorized
                  travelers, routed through the approved business booking flow — not a generic
                  consumer request.
                </p>

                {/* Orange Disclaimer Box */}
                <div className="w-full bg-[#FFF7ED] text-[#EA580C] rounded-[10px] p-4 flex items-start gap-3 text-xs font-normal font-sans leading-5">
                  <Info className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                  <p>
                    If business booking isn&apos;t available for your organization yet, we&apos;ll say so
                    and route you to Support — never a silent fallback to consumer booking that loses
                    your policy or payer context.
                  </p>
                </div>

                {/* Action Button */}
                <div className="pt-2">
                  <Link
                    href="/create-business-account"
                    className="px-6 py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-[999px] text-base font-semibold font-heading inline-flex justify-center items-center transition-colors shadow-xs"
                  >
                    Create Business Account
                  </Link>
                </div>
              </div>

              {/* Right Column: Team Image */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-[460px] h-80 sm:h-96 rounded-[20px] overflow-hidden shadow-lg border border-[#E5E7EB]">
                  <Image
                    src="/images/business-overview/Rectangle 4.png"
                    alt="Book for your team"
                    fill
                    className="object-cover object-center rounded-[20px]"
                    sizes="(max-width: 1024px) 100vw, 460px"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Row 2: Book for a guest */}
      <div id="book-guest" className="py-16 lg:py-20 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              {/* Left Column: Guest Image */}
              <div className="lg:col-span-5 order-2 lg:order-1 flex justify-center">
                <div className="relative w-full max-w-[460px] h-80 sm:h-96 rounded-[20px] overflow-hidden shadow-lg border border-[#E5E7EB]">
                  <Image
                    src="/images/business-overview/Rectangle 5.png"
                    alt="Book for a guest"
                    fill
                    className="object-cover object-center rounded-[20px]"
                    sizes="(max-width: 1024px) 100vw, 460px"
                  />
                </div>
              </div>

              {/* Right Column: Content */}
              <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-start items-start gap-3.5">
                <div className="text-xs font-semibold tracking-tight text-[#64748B] font-heading uppercase">
                  ARRANGE RIDES · GUESTS
                </div>

                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1528] font-heading leading-10">
                  Book for a guest
                </h2>

                <p className="text-base font-normal text-[#64748B] font-sans leading-6">
                  Arrange travel for a guest — someone outside your organization account. The canonical
                  model allows the passenger to travel without installing the app.
                </p>

                {/* Orange Disclaimer Box */}
                <div className="w-full bg-[#FFF7ED] text-[#EA580C] rounded-[10px] p-4 flex items-start gap-3 text-xs font-normal font-sans leading-5">
                  <Info className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                  <p>
                    Exact guest communication, pickup and identity mechanics are shown in the approved
                    booking flow, not invented on this page — passenger price, payer and receipt
                    always come from the authoritative booking source.
                  </p>
                </div>

                {/* Action Button */}
                <div className="pt-2">
                  <Link
                    href="/create-business-account"
                    className="px-6 py-3.5 bg-[#245DFF] hover:bg-blue-600 active:bg-blue-700 text-white rounded-[999px] text-base font-semibold font-heading inline-flex justify-center items-center transition-colors shadow-xs"
                  >
                    Create Business Account
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
