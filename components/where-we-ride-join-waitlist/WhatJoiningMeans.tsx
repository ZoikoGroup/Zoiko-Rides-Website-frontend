import { ScrollReveal } from "@/components/shared/ScrollReveal";

const JOINING_MEANS = [
  {
    title: "1. Interest only",
    description: (
      <>
        Joining records your<br />interest. You&apos;re not in a<br />queue or guaranteed a<br />spot.
      </>
    ),
  },
  {
    title: (
      <>
        2. No account<br />created
      </>
    ),
    description: (
      <>
        We won&apos;t create a rider<br />account. You&apos;ll need to sign<br />up normally when you&apos;re<br />ready.
      </>
    ),
  },
  {
    title: (
      <>
        3. Future updates<br />only
      </>
    ),
    description: (
      <>
        We&apos;ll contact you about<br />relevant availability in your<br />area when things change.
      </>
    ),
  },
  {
    title: (
      <>
        4. No pricing<br />guaranteed
      </>
    ),
    description: (
      <>
        Prices and service terms<br />are determined when we<br />launch in your area.
      </>
    ),
  },
];

export function WhatJoiningMeans() {
  return (
    <section className="w-full bg-white px-6 py-16 lg:px-24">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-10">
        <ScrollReveal className="text-center w-full">
          <h2 className="text-[#12131C] text-3xl md:text-4xl font-bold font-['Space_Grotesk']">
            What joining means
          </h2>
        </ScrollReveal>

        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {JOINING_MEANS.map((item, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1} className="h-full">
              <div className="flex h-full flex-col justify-start gap-6 rounded-2xl border border-blue-400/60 border-l-[3.5px] border-l-blue-600 bg-white p-7 shadow-xs">
                <h3 className="font-['Space_Grotesk'] text-base font-bold leading-snug text-blue-600">
                  {item.title}
                </h3>
                <p className="font-['Inter'] text-sm font-normal leading-relaxed text-gray-500">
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