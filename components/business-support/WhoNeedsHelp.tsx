"use client";

import { useEffect, useRef, useState } from "react";
import { Info } from "lucide-react";

const whoOptions = [
  "Me",
  "Someone I arranged travel for",
  "A guest",
  "Not sure",
];

const referenceOptions = ["Yes, I'll add it", "No / not applicable"];

export default function WhoNeedsHelp() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const [visible, setVisible] = useState(false);
  const [who, setWho] = useState("Me");
  const [reference, setReference] = useState("Yes, I'll add it");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-transparent font-['Space_Grotesk']"
    >
      {/* =====================================================
          BACKGROUND IMAGE
      ===================================================== */}
      <img
        src="/images/business-support/bg.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 z-0 h-full w-full object-cover opacity-100"
      />

      {/* =====================================================
          CONTENT
      ===================================================== */}
      <div className="relative z-10 mx-auto w-full max-w-[1152px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

        {/* Header */}
        <div
          className={`transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-3.5">

            <span className="text-xs font-semibold uppercase leading-5 tracking-tight text-white/70">
              A FEW QUICK DETAILS
            </span>

            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl sm:leading-10">
              Who needs help?
            </h2>

            <p className="max-w-[620px] text-sm font-normal leading-6 text-white/75 sm:text-base">
              We only ask what&apos;s relevant to your category —
              organization, ride or billing references are optional and used
              only if you have them.
            </p>

          </div>
        </div>

        {/* Form Card */}
        <div
          className={`mt-10 rounded-[20px] border border-stone-200 bg-white p-5 shadow-[0_20px_50px_rgba(0,0,0,0.18)] transition-all duration-700 ease-out sm:p-6 lg:p-8 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-6">

            {/* Progress */}
            <div className="flex items-center gap-2">

              {/* Step 1 */}
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600">
                <span className="text-xs font-bold leading-4 text-white">
                  1
                </span>
              </div>

              <div className="h-0.5 flex-1 bg-stone-200" />

              {/* Step 2 */}
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600">
                <span className="text-xs font-bold leading-4 text-white">
                  2
                </span>
              </div>

              <div className="h-0.5 flex-1 bg-stone-200" />

              {/* Step 3 */}
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-200">
                <span className="text-xs font-bold leading-4 text-zinc-500">
                  3
                </span>
              </div>

              <div className="h-0.5 flex-1 bg-stone-200" />

              {/* Step 4 */}
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-200">
                <span className="text-xs font-bold leading-4 text-zinc-500">
                  4
                </span>
              </div>
            </div>

            {/* Who is this about */}
            <div className="flex flex-col gap-1.5 pt-1">

              <span className="text-xs font-bold uppercase leading-4 tracking-tight text-zinc-500">
                STEP 2 OF 4 · PURPOSE: WHO THIS HELP IS FOR
              </span>

              <h3 className="text-base font-bold leading-6 text-zinc-900">
                Who is this about?
              </h3>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {whoOptions.map((option) => {
                  const selected = who === option;

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setWho(option)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold leading-5 transition-all duration-200 ${
                        selected
                          ? "border border-blue-600 bg-blue-50 text-blue-600"
                          : "border border-stone-200 bg-white text-zinc-900 hover:border-blue-300 hover:bg-blue-50"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Booking Reference */}
            <div className="flex flex-col gap-1.5">

              <span className="text-xs font-bold uppercase leading-4 tracking-tight text-zinc-500">
                OPTIONAL · HELPS US FIND THE RIGHT TRIP
              </span>

              <h3 className="text-base font-bold leading-6 text-zinc-900">
                Do you have a ride or booking reference?
              </h3>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {referenceOptions.map((option) => {
                  const selected = reference === option;

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setReference(option)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold leading-5 transition-all duration-200 ${
                        selected
                          ? "border border-blue-600 bg-blue-50 text-blue-600"
                          : "border border-stone-200 bg-white text-zinc-900 hover:border-blue-300 hover:bg-blue-50"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Info */}
            <div className="border-t border-stone-200 pt-4">
              <div className="flex items-start gap-2">

                <Info
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-500"
                  strokeWidth={1.8}
                />

                <p className="text-xs font-normal leading-5 text-zinc-500">
                  We only show references you&apos;re authorized to see. If
                  you&apos;re signed in, we reuse that context safely — no
                  organization data from other accounts is ever shown.
                </p>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}