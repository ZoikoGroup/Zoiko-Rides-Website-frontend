"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";

export default function Confirmation() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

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
      className="w-full bg-[#F5F5F4] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1152px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`transition-all duration-700 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <span className="text-xs font-semibold uppercase leading-5 tracking-tight text-zinc-500 font-['Inter']">
            CONFIRMATION
          </span>

          <h2 className="mt-3.5 max-w-[560px] text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl sm:leading-10 font-['Inter']">
            Your request has been received
          </h2>
        </div>

        {/* Confirmation Card */}
        <div
          className={`mt-8 flex w-full flex-col items-center rounded-[20px] border border-stone-200 bg-white p-6 transition-all duration-700 sm:mt-10 sm:p-9 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          {/* Success Icon */}
          <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-green-100">
            <Check
              className="h-7 w-7 text-emerald-600"
              strokeWidth={2.6}
            />
          </div>

          {/* Case Reference */}
          <h3 className="pt-3 text-center text-xl font-bold leading-8 text-zinc-900 font-['Inter']">
            Case ref — example only
          </h3>

          {/* Confirmation Message */}
          <p className="pb-3.5 text-center text-xs font-normal leading-5 text-zinc-500 font-['Inter']">
            Accepted just now · A confirmation is sent to your selected
            contact method
          </p>

          {/* Next Step */}
          <div className="w-full max-w-[460px] rounded-[10px] bg-[#F5F5F4] px-4 py-3.5">
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold uppercase leading-4 tracking-tight text-zinc-500 font-['Inter']">
                NEXT STEP
              </span>

              <p className="text-sm font-normal leading-5 text-zinc-600 font-['Inter']">
                We&apos;ll follow up using your preferred contact method. A
                case reference like this only appears after your request is
                actually accepted — never shown in advance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}