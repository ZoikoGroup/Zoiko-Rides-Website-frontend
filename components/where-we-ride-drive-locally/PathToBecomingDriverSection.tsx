"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STEPS = [
  {
    step: 1,
    side: "right",
    title: "Start Onboarding",
    description:
      "Create your account and begin the application process with basic information.",
  },
  {
    step: 2,
    side: "left",
    title: "Verify Identity & Documents",
    description:
      "Complete identity verification and submit required driver documents per local requirements.",
  },
  {
    step: 3,
    side: "right",
    title: "Vehicle Registration",
    description:
      "Register your vehicle and provide required insurance and registration information.",
  },
  {
    step: 4,
    side: "left",
    title: "Readiness Check",
    description:
      "Our team reviews your information and determines whether you're ready to drive.",
  },
  {
    step: 5,
    side: "right",
    title: "Go Online & Earn",
    description:
      "Once approved, manage your availability and receive ride requests from passengers.",
  },
];

export function PathToBecomingDriverSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 font-['Space_Grotesk'] sm:text-4xl leading-[64px]">
              Your Path to Becoming a Driver
            </h2>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative mt-16">
          {/* Vertical Center Line */}
          <div className="absolute left-6 top-6 bottom-6 w-1 bg-blue-600 sm:left-1/2 sm:-ml-0.5" />

          <div className="space-y-12 sm:space-y-16">
            {STEPS.map((item, index) => {
              const isRight = item.side === "right";
              return (
                <ScrollReveal key={item.step} delay={index * 0.08}>
                  <div className="relative flex flex-col sm:flex-row sm:items-center">
                    {/* Circle on Center Line */}
                    <div className="absolute left-6 -translate-x-1/2 flex size-12 items-center justify-center rounded-full bg-blue-600 text-white font-bold text-xl font-['Space_Grotesk'] shadow-md z-10 sm:left-1/2">
                      {item.step}
                    </div>

                    {/* Left Column Content (on desktop if left side) */}
                    <div className={`pl-16 sm:pl-0 sm:w-1/2 ${isRight ? "sm:invisible sm:order-1" : "sm:order-1 sm:pr-12 sm:text-right"}`}>
                      {!isRight && (
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 font-['Space_Grotesk'] leading-6">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-5 text-stone-500 font-['Inter']">
                            {item.description}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Right Column Content (on desktop if right side) */}
                    <div className={`pl-16 sm:pl-0 sm:w-1/2 ${isRight ? "sm:order-2 sm:pl-12 sm:text-left" : "sm:invisible sm:order-2"}`}>
                      {isRight && (
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 font-['Space_Grotesk'] leading-6">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-5 text-stone-500 font-['Inter']">
                            {item.description}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
