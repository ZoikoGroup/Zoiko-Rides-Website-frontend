"use client";

import { useEffect, useRef, useState } from "react";

export default function ExampleArticle() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1760px] flex-col items-start gap-6 px-5 sm:px-8 lg:px-16 xl:px-36">

        {/* Heading */}
        <div
          className={`flex w-full flex-col items-start gap-3.5 transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-xs font-semibold leading-5 tracking-tight text-[#707070]">
            EXAMPLE ARTICLE
          </p>

          <h2 className="max-w-[560px] text-3xl font-bold leading-tight text-[#102A5C] sm:text-4xl">
            Answer-first, not SEO-first
          </h2>
        </div>

        {/* Article Card */}
        <div
          className={`flex w-full flex-col items-center gap-6 rounded-[20px] bg-[#F5F5F5] px-5 py-6 transition-all duration-700 ease-out sm:px-7 sm:py-8 lg:flex-row lg:items-center lg:gap-9 lg:px-9 lg:py-11 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
          style={{
            transitionDelay: "150ms",
          }}
        >
          {/* Image */}
          <div className="w-full shrink-0 overflow-hidden rounded-[20px] sm:max-w-[450px] lg:w-96 lg:max-w-none">
            <img
              src="/images/rider-support/example.png"
              alt="Example article"
              className="h-auto w-full rounded-[20px] object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>

          {/* Content */}
          <div className="flex w-full min-w-0 flex-col items-start gap-3.5">

            {/* Status */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-1.5 rounded-full bg-[#EEEEEE] px-3.5 py-1.5">
                <div className="h-1.5 w-1.5 rounded-full bg-[#39A96B]" />

                <span className="text-xs font-bold leading-4 tracking-tight text-[#39A96B]">
                  Current
                </span>
              </div>

              <span className="text-xs font-normal leading-4 text-[#707070]">
                Reviewed recently
              </span>
            </div>

            {/* Article title */}
            <h3 className="w-full max-w-[506px] pt-0.5 text-2xl font-bold leading-8 text-[#102A5C] sm:text-3xl sm:leading-8">
              How do I get a receipt for a ride?
            </h3>

            {/* Answer */}
            <div className="w-full max-w-[603px] border-b border-[#E8D98A] pb-5">
              <p className="text-sm font-normal leading-6 text-[#102A5C] sm:text-base">
                Receipts are available for every completed ride from your
                trip history in the app or on the web. You don&apos;t need
                to contact support for a standard receipt — it&apos;s
                generated automatically once a trip is marked complete.
              </p>
            </div>

            {/* Steps */}
            <div className="flex w-full max-w-[457px] flex-col gap-3.5 py-2.5">

              {/* Step 1 */}
              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-xl bg-[#2457FF]">
                  <span className="text-xs font-bold leading-4 text-white">
                    1
                  </span>
                </div>

                <p className="text-sm font-normal leading-5 text-[#525252]">
                  Open your trip history and select the ride.
                </p>
              </div>

              {/* Step 2 */}
              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-xl bg-[#2457FF]">
                  <span className="text-xs font-bold leading-4 text-white">
                    2
                  </span>
                </div>

                <p className="text-sm font-normal leading-5 text-[#525252]">
                  Select &quot;Get receipt&quot; to view or download it.
                </p>
              </div>

              {/* Step 3 */}
              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-xl bg-[#2457FF]">
                  <span className="text-xs font-bold leading-4 text-white">
                    3
                  </span>
                </div>

                <p className="text-sm font-normal leading-5 text-[#525252]">
                  Still missing? Continue to fare help below.
                </p>
              </div>
            </div>

            {/* Related links */}
            <div className="flex w-full flex-wrap items-start gap-2.5 border-t border-[#E8D98A] pt-5">

              <button
                type="button"
                className="rounded-full border border-[#102A5C] px-6 py-3.5 text-sm font-semibold leading-6 text-[#102A5C] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#102A5C] hover:text-white sm:text-base"
              >
                Fare help
              </button>

              <button
                type="button"
                className="rounded-full border border-[#102A5C] px-6 py-3.5 text-sm font-semibold leading-6 text-[#102A5C] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#102A5C] hover:text-white sm:text-base"
              >
                Get help with a trip
              </button>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}