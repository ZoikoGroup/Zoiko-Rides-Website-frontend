import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function ReadyToGetHelp() {
  return (
    <div className="relative w-full bg-[#091B3D] flex items-center justify-center overflow-hidden font-sans">
      {/* Background Image and Blue Tint Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/support/bg.png"
          alt="Ready to get help support team"
          fill
          className="object-cover opacity-20"
          priority
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 md:py-20 text-center space-y-6">
        {/* Header and Subtitle */}
        <div className="space-y-3">
          <h2 className="text-3xl font-['Space_Grotesk'] md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Ready to get help?
          </h2>
          <p className="text-sm md:text-base text-blue-100/90 max-w-xl mx-auto font-normal">
            Select a topic above or reach out to our support team now.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/contact#message-form"
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-7 py-3.5 rounded-xl transition-colors shadow-lg shadow-blue-600/30 flex items-center justify-center"
          >
            Submit support request
          </Link>
          <Link
            href="#support-topics"
            className="bg-transparent hover:bg-white/10 text-white font-medium text-sm px-7 py-3.5 rounded-xl border border-white transition-colors flex items-center justify-center"
          >
            Browse all topics
          </Link>
        </div>
      </div>
    </div>
  );
}
