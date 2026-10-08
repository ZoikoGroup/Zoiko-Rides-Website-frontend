"use client";

import Image from "next/image";
import Link from "next/link";
import { Lock } from "lucide-react";

export default function AddAssistanceNeedsBanner() {
  return (
    <section className="w-full bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-12 xl:px-24">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-3xl shadow-2xl">
        
        {/* Background Image with Dark Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/business-safety-and-accessibility/Complementary - Section 18_ Final CTA (3).png"
            alt="Zoiko Rides Business Booking"
            fill
            className="object-cover "
            sizes="(max-width: 1240px) 100vw, 1240px"
          />
        </div>

        {/* Content Container */}
        <div className="relative z-10 flex flex-col items-center px-6 py-16 text-center sm:px-12 sm:py-20 lg:px-20">
          
          {/* Sign-in Required Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-md">
            <Lock className="h-3.5 w-3.5 text-white" />
            <span className="font-['Inter'] text-xs font-semibold text-white">
              Sign-in required
            </span>
          </div>

          {/* Heading */}
          <h2 className="mt-6 max-w-[720px] font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            Add assistance needs to a booking
          </h2>

          {/* Subtitle */}
          <p className="mt-4 max-w-[620px] font-['Inter'] text-base leading-7 text-gray-200 sm:text-lg">
            Accessibility and assistance options are set in the booking flow. That’s where you’ll see what can be confirmed for the ride.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/create-business-account"
              className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#2457FF] px-8 py-3.5 font-['Inter'] text-base font-bold text-white shadow-lg transition-all duration-200 hover:bg-blue-700 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-zinc-900"
            >
              Open booking accessibility
            </Link>
            <Link
              href="/book-manage-travel"
              className="inline-flex min-h-[52px] items-center justify-center rounded-xl border-2 border-white bg-transparent px-8 py-3.5 font-['Inter'] text-base font-bold text-white transition-all duration-200 hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-zinc-900"
            >
              Book &amp; manage travel
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
