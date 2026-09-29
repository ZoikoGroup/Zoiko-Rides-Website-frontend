import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function SupportHero() {
  return (
    <div className="relative w-full bg-gradient-to-r from-[#091B3D] to-[#1A2A4D] flex items-center justify-start overflow-hidden font-sans">
      {/* Background Image and Blue Tint Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/support/1.png"
          alt="Support for existing Zoiko Rides partners"
          fill
          className="object-cover opacity-20"
          priority
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-20 w-full space-y-6">
        {/* Small Eyebrow Text */}
        <div className="space-y-1">
          <h1 className="text-3xl font-['Space_Grotesk'] md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] max-w-3xl">
            Support for existing Zoiko Rides partners
          </h1>
        </div>

        {/* Description Paragraph */}
        <p className="text-sm md:text-base text-blue-100/90 leading-relaxed max-w-2xl font-normal">
          Help with operations, integration, settlements, compliance and
          administration. Select your issue below to reach the right team.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href="#support-topics"
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-7 py-3.5 rounded-xl transition-colors shadow-lg shadow-blue-600/30 flex items-center justify-center"
          >
            Browse support topics
          </Link>
          <Link
            href="#faq"
            className="bg-white hover:bg-neutral-100 text-neutral-900 font-medium text-sm px-7 py-3.5 rounded-xl transition-colors shadow-lg flex items-center justify-center"
          >
            See common questions
          </Link>
        </div>
      </div>
    </div>
  );
}
