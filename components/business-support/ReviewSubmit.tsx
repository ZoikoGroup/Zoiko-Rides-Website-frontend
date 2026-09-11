"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Info } from "lucide-react";

const reviewItems = [
  {
    label: "Category",
    value: "Ride or traveler help",
  },
  {
    label: "Who this is about",
    value: "Me",
  },
  {
    label: "Ride reference",
    value: "Added",
  },
  {
    label: "Contact method",
    value: "Selected",
  },
  {
    label: "Attachment",
    value: "None added",
  },
  {
    label: "Privacy notice",
    value: "Reviewed",
    editable: false,
  },
];

export default function ReviewSubmit() {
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
      className="w-full bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col items-center px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`w-full transition-all duration-700 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="flex flex-col items-center gap-3">
            <span className="text-center text-xs font-semibold uppercase leading-5 tracking-tight text-zinc-500 font-['Inter']">
              REVIEW &amp; SUBMIT
            </span>

            <h2 className="max-w-[560px] text-center text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl sm:leading-10 font-['Inter']">
              Check everything before you send it
            </h2>
          </div>
        </div>

        {/* Review Content */}
        <div
          className={`mt-8 flex w-full flex-col gap-6 transition-all duration-700 sm:mt-10 lg:flex-row lg:items-start lg:justify-center lg:gap-12 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          {/* Review Card */}
          <div className="w-full rounded-[20px] bg-[#F5F5F4] p-5 sm:p-8 lg:w-[555px]">
            <div className="flex flex-col">
              {reviewItems.map((item, index) => (
                <div
                  key={item.label}
                  className={`flex items-start justify-between gap-4 py-3 ${
                    index !== reviewItems.length - 1
                      ? "border-b border-stone-200"
                      : ""
                  }`}
                >
                  {/* Label */}
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-normal leading-4 text-zinc-500 font-['Inter']">
                      {item.label}
                    </span>
                  </div>

                  {/* Value + Edit */}
                  <div className="flex shrink-0 items-center justify-end gap-2.5 text-right">
                    <span className="max-w-[180px] text-sm font-normal leading-5 text-zinc-900 font-['Inter'] sm:max-w-none">
                      {item.value}
                    </span>

                    {item.editable !== false && (
                      <button
                        type="button"
                        className="text-xs font-semibold leading-4 text-blue-600 transition-colors hover:text-blue-800 font-['Inter']"
                      >
                        Edit
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative h-[240px] w-full overflow-hidden rounded-[20px] sm:h-[320px] lg:h-[320px] lg:w-[460px]">
            <Image
              src="/images/business-support/review-submit.png"
              alt="Review and submit support request"
              fill
              sizes="(max-width: 1024px) 100vw, 460px"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>

        {/* Information */}
        <div
          className={`mt-6 flex w-full items-start justify-center gap-2 transition-all duration-700 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}
        >
          <Info
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-500"
            strokeWidth={1.8}
          />

          <p className="max-w-[650px] text-center text-xs font-normal leading-4 text-zinc-500 font-['Inter']">
            It&apos;s safe to submit once — if a submission is ever uncertain,
            we recover it rather than creating a duplicate case.
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="button"
          className={`mt-6 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg font-['Inter'] ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}
        >
          Submit request
        </button>
      </div>
    </section>
  );
}