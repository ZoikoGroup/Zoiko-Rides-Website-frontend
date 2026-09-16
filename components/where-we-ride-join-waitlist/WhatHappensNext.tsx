import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STEPS = [
  {
    number: "1",
    title: "You submit",
    description:
      "Tell us your contact information and area of interest.",
  },
  {
    number: "2",
    title: "We confirm",
    description:
      "You'll see a confirmation that we received your interest.",
  },
  {
    number: "3",
    title: "We keep you posted",
    description:
      "When relevant availability comes to your area, we'll reach out based on your preferences.",
  },
  {
    number: "4",
    title: "You can manage preferences",
    description:
      "Update your contact preferences or remove your interest anytime through our privacy center.",
  },
];

export function WhatHappensNext() {
  return (
    <section className="w-full bg-white px-6 py-20 lg:px-36">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-12">
        <ScrollReveal className="text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-[64px] text-gray-800 md:text-4xl">
            What happens next
          </h2>
        </ScrollReveal>

        <div className="relative w-full max-w-[720px]">
          {/* Vertical connector line */}
          <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-blue-600/30" aria-hidden="true" />

          <div className="flex flex-col gap-10">
            {STEPS.map((step, idx) => (
              <ScrollReveal key={step.number} delay={idx * 0.1}>
                <div className="relative flex items-start gap-9">
                  <div className="z-10 flex size-12 shrink-0 items-center justify-center rounded-3xl bg-blue-600">
                    <span className="text-center font-['Space_Grotesk'] text-xl font-bold leading-8 text-white">
                      {step.number}
                    </span>
                  </div>
                  <div className="flex flex-col gap-4 pt-1">
                    <h3 className="font-['Space_Grotesk'] text-lg font-semibold leading-7 text-gray-800">
                      {step.title}
                    </h3>
                    <p className="max-w-[440px] font-['Inter'] text-base font-normal leading-6 text-gray-500">
                      {step.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
