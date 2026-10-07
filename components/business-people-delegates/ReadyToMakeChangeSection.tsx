"use client";

import Image from "next/image";
import Link from "next/link";
import { Lock } from "lucide-react";

export default function ReadyToMakeChangeSection() {
  return (
    <section className="w-full bg-white px-5 py-12 sm:px-8 md:px-12 lg:px-20 lg:py-16 xl:px-36">
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-col items-center justify-between gap-10 rounded-3xl bg-[#18181B] p-8 text-white sm:p-12 lg:flex-row">
          {/* Left Content Area */}
          <div className="flex flex-1 flex-col items-start gap-5">
            {/* Sign-in required badge */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 font-['Inter'] text-xs font-semibold text-white">
              <Lock className="h-3 w-3" />
              <span>Sign-in required</span>
            </div>

            {/* Title */}
            <h2 className="font-['Space_Grotesk'] text-3xl font-semibold leading-tight sm:text-4xl">
              Ready to make a change?
            </h2>

            {/* Description */}
            <p className="max-w-[520px] font-['Inter'] text-sm leading-6 text-zinc-300 sm:text-base sm:leading-7">
              Adding people, assigning roles and granting delegation happen in
              Users, travelers &amp; delegates. You’ll need to sign in with an
              account that’s allowed to manage people.
            </p>

            {/* Action Buttons */}
            <div className="mt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href="/create-business-account"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 font-['Inter'] text-sm font-semibold text-[#0B1528] shadow-sm transition-all duration-200 hover:bg-gray-100"
              >
                Open people management
              </Link>

              <Link
                href="/business-support"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-6 py-3 font-['Inter'] text-sm font-semibold text-white transition-all duration-200 hover:bg-white/10"
              >
                Get support
              </Link>
            </div>

            {/* Informational Subtext */}
            <p className="font-['Inter'] text-xs text-zinc-400">
              This page can’t add people, change roles or grant access.
            </p>
          </div>

          {/* Right Image */}
          <div className="relative h-[280px] w-full max-w-[340px] shrink-0 overflow-hidden rounded-2xl sm:h-[320px]">
            <Image
              src="/images/business-people-delegates/Person using a phone (2).png"
              alt="Person using a phone"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
