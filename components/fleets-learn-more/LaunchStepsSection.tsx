"use client";

import { ScrollReveal } from "@/components/shared/ScrollReveal";

export function LaunchStepsSection() {
  const steps = [
    { num: 1, title: "Submit interest", desc: "Fill out the initial enquiry form with your fleet details." },
    { num: 2, title: "Complete application", desc: "Provide necessary documents and driver information." },
    { num: 3, title: "Governance review", desc: "Our team reviews your application for compliance." },
    { num: 4, title: "Begin onboarding", desc: "Get access to the portal and integrate your systems." },
    { num: 5, title: "Offload onto network", desc: "Start receiving trips and managing your fleet operations." },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-20 xl:px-36">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-16 text-center max-w-3xl mx-auto">
            From initial interest to first ride: what to expect
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal delay={0.1} className="relative aspect-square md:aspect-[4/3] lg:aspect-square rounded-3xl overflow-hidden bg-slate-100 order-2 lg:order-1">
            <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-bold text-xl">
              Professional Driver Image
            </div>
          </ScrollReveal>

          <div className="order-1 lg:order-2 space-y-8">
            {steps.map((step, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="flex relative">
                  {idx !== steps.length - 1 && (
                    <div className="absolute left-6 top-14 bottom-[-32px] w-0.5 bg-slate-200" />
                  )}
                  <div className="w-12 h-12 rounded-full bg-blue-50 text-[#245DFF] font-bold flex items-center justify-center flex-shrink-0 z-10 border-4 border-white shadow-sm">
                    {step.num}
                  </div>
                  <div className="ml-6 pt-2">
                    <h4 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h4>
                    <p className="text-slate-600">{step.desc}</p>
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
