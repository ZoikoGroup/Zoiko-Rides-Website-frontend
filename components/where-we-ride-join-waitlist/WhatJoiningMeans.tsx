import { ScrollReveal } from "@/components/shared/ScrollReveal";

const JOINING_MEANS = [
  {
    title: "Interest only",
    description:
      "Joining records your interest. You're not in a queue or guaranteed a spot.",
  },
  {
    title: "No account created",
    description:
      "We won't create a rider account. You'll need to sign up normally when you're ready.",
  },
  {
    title: "Future updates only",
    description:
      "We'll contact you about relevant availability in your area when things change.",
  },
  {
    title: "No pricing guaranteed",
    description:
      "Prices and service terms are determined when we launch in your area.",
  },
];

export function WhatJoiningMeans() {
  return (
    <section className="w-full bg-[#FBFCFF] px-6 py-20 lg:px-36">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-12">
        <ScrollReveal className="text-center">
          <h2 className="font-['Space_Grotesk'] text-3xl font-bold leading-[64px] text-gray-800 md:text-4xl">
            What joining means
          </h2>
        </ScrollReveal>

        <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {JOINING_MEANS.map((item, idx) => (
            <ScrollReveal key={item.title} delay={idx * 0.1}>
              <div className="flex h-full min-h-[224px] flex-col gap-4 rounded-xl border border-blue-600 border-l-4 bg-white px-8 py-8">
                <h3 className="font-['Space_Grotesk'] text-lg font-semibold leading-7 text-primary-button">
                  {item.title}
                </h3>
                <p className="font-['Inter'] text-base font-normal leading-6 text-gray-500">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
