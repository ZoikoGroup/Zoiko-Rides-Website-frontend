import React from "react";
import Image from "next/image";

export default function HowSupportWorks() {
  return (
    <div className="w-full bg-white py-16 px-4 md:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Main Section Header */}
        <div>
          <h1 className="text-3xl font-['Space_Grotesk'] md:text-4xl font-extrabold text-neutral-900 tracking-tight">
            How support works
          </h1>
        </div>

        {/* Row 1: Left Text, Right Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Text Content */}
          <div className="space-y-6">
            <h2 className="text-xl font-['Space_Grotesk'] md:text-2xl font-bold text-neutral-900">
              We&apos;re here when you need us
            </h2>
            <div className="space-y-4 text-neutral-600 text-sm md:text-base leading-relaxed">
              <p>
                When you submit a support request, we classify it based on your
                topic, priority and urgency. Your request is routed to the right
                team for fastest resolution.
              </p>
              <p>
                You&apos;ll have a secure channel to communicate with our
                support team, share sensitive information, and track progress on
                your case.
              </p>
              <p>
                For urgent safety or operational issues, we prioritize your
                request and ensure it reaches on-call specialists.
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative w-full h-[300px] md:h-[360px] overflow-hidden">
            <Image
              src="/images/support/right.png"
              alt="Zoiko Rides Support Team"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Row 2: Left Image, Right Text */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="relative w-full h-[300px] md:h-[360px] overflow-hidden">
            <Image
              src="/images/support/left.png"
              alt="Secure and Confidential Support Dashboard"
              fill
              className="object-cover"
            />
          </div>

          {/* Right Text Content */}
          <div className="space-y-6 order-1 lg:order-2">
            <h2 className="text-xl md:text-2xl font-bold text-neutral-900">
              Secure & confidential
            </h2>
            <div className="space-y-4 text-neutral-600 text-sm md:text-base leading-relaxed">
              <p>
                Your case information is encrypted and only visible to
                authorized team members. We never share your data with
                unauthorized parties or disclose case details publicly.
              </p>
              <p>
                You can securely attach documents, contracts, screenshots, and
                other evidence to your case. All information is retained
                according to our data retention policy.
              </p>
              <p>
                For sensitive matters like appeals, financial adjustments or
                compliance issues, only the accountable team can access and act
                on your request.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
