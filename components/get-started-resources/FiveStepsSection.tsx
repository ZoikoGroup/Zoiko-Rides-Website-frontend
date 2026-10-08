"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    number: "1",
    title: "Understand your\nBusiness account",
    description:
      "What a Business account is and what you need before setting it up.",
  },
  {
    number: "2",
    title: "Confirm admin\nownership",
    description:
      "Decide who manages travel settings and access for your organization.",
  },
  {
    number: "3",
    title: "Invite your first\ntravelers",
    description:
      "What to prepare before inviting people, and what each role can do.",
  },
  {
    number: "4",
    title: "Configure core\ndefaults",
    description: "Set who can book, where, when and at whose cost.",
  },
  {
    number: "5",
    title: "Check what to set\nup next",
    description:
      "Billing, policies, delegates and safety settings to review before the first ride.",
  },
];

export default function FiveStepsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="five-steps"
      ref={sectionRef}
      className={`w-full scroll-mt-20 bg-white px-5 py-16 transition-all duration-1000 ease-out sm:px-8 md:px-10 lg:px-12 lg:py-20 xl:px-0 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1160px]">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="max-w-[540px] font-['Space_Grotesk'] text-3xl font-semibold leading-tight text-[#0B1528] sm:text-4xl">
            Five steps to set up Business
          </h2>

          <p className="max-w-[380px] font-['Inter'] text-sm font-normal leading-6 text-[#475569] sm:text-base">
            Work through them in order. Each step explains what&apos;s involved
            and where to do it.
          </p>
        </div>

        {/* 5 Cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`group relative flex min-h-[250px] flex-col rounded-[20px] border border-[#E5E7EB] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BFDBFE] hover:shadow-md ${
                visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{
                transitionDelay: visible ? `${index * 80}ms` : "0ms",
              }}
            >
              {/* Badge */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[18px] bg-[#F1F5F9] transition-colors duration-300 group-hover:bg-[#EFF6FF]">
                <span className="font-['Space_Grotesk'] text-base font-semibold text-[#2563EB]">
                  {step.number}
                </span>
              </div>

              {/* Title */}
              <h3 className="mt-4 font-['Space_Grotesk'] text-lg font-semibold leading-6 whitespace-pre-line text-[#0B1528]">
                {step.title}
              </h3>

              {/* Description */}
              <p className="mt-2.5 font-['Inter'] text-sm font-normal leading-5 text-[#475569]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
