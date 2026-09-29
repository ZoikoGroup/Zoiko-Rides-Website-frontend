import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function AnswerFirstArticle() {
  const steps = [
    "Open your trip history and select the ride.",
    'Select "Get receipt" to view or download it.',
    "Still missing? Continue to fare help below.",
  ];

  return (
    <div className="w-full bg-[#FFFFFF] py-16 px-4 md:px-8 flex justify-center font-sans">
      <div className="w-full max-w-6xl flex flex-col items-start">
        {/* Header Section */}
        <div className="mb-10 text-left">
          <span className="text-xs font-semibold font-['Space_Grotesk'] tracking-widest text-neutral-500 uppercase mb-3 block">
            EXAMPLE ARTICLE
          </span>
          <h1 className="text-3xl md:text-4xl font-['Space_Grotesk'] lg:text-5xl font-bold tracking-tight text-neutral-900">
            Answer-first, not SEO-first
          </h1>
        </div>

        {/* Main Card Container */}
        <div className="bg-[#F5F4F1] rounded-3xl p-8 md:p-10 border border-neutral-200/80 shadow-sm w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Image */}
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden aspect-[4/3] w-full">
              <Image
                src="/images/help-centre/car.png"
                alt="Zoiko Rides Driver"
                fill
                className="object-cover"
              />
            </div>

            {/* Right Column: Content */}
            <div className="lg:col-span-7 space-y-6">
              {/* Status Badges */}
              <div className="flex items-center gap-3 text-xs font-medium">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  Current
                </span>
                <span className="text-neutral-500">
                  Reviewed recently
                </span>
              </div>

              {/* Question & Description */}
              <div className="space-y-3">
                <h2 className="text-2xl md:text-3xl font-['Space_Grotesk'] font-bold text-neutral-900 tracking-tight">
                  How do I get a receipt for a ride?
                </h2>
                <p className="text-sm md:text-base text-neutral-600 leading-relaxed">
                  Receipts are available for every completed ride from your trip
                  history in the app or on the web. You don&apos;t need to
                  contact support for a standard receipt — it&apos;s generated
                  automatically once a trip is marked complete.
                </p>
              </div>

              {/* Steps List */}
              <div className="space-y-3 py-2 border-t border-b border-neutral-100">
                {steps.map((step, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                      {index + 1}
                    </div>
                    <p className="text-sm text-neutral-700 font-medium">
                      {step}
                    </p>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/rides-fare-quote-guide"
                  className="px-6 py-2.5 rounded-full border border-neutral-300 text-sm font-medium text-neutral-900 hover:border-neutral-900 transition-colors"
                >
                  Fare help
                </Link>
                <a
                  href="#trip-help"
                  className="px-6 py-2.5 rounded-full border border-neutral-300 text-sm font-medium text-neutral-900 hover:border-neutral-900 transition-colors"
                >
                  Get help with a trip
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
