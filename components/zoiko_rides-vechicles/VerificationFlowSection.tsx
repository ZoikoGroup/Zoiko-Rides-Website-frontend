import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STEPS = [
  {
    step: 1,
    title: "Start Driving",
    description: "Begin your driver application and onboarding",
  },
  {
    step: 2,
    title: "Submit Vehicle Information",
    description: "Enter your vehicle details and specifications",
  },
  {
    step: 3,
    title: "Upload Required Documents",
    description: "Provide registration, insurance, and inspection documents",
  },
  {
    step: 4,
    title: "Verification Review",
    description: "Our team reviews your vehicle information and documents",
  },
  {
    step: 5,
    title: "Vehicle Ready for Eligible Trips",
    description: "Your vehicle is approved and ready for service",
  },
];

export function VerificationFlowSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: 5 Steps */}
          <ScrollReveal className="lg:col-span-6">
            <h2 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
              How final vehicle verification works
            </h2>

            <div className="mt-8 space-y-0">
              {STEPS.map((item, index) => {
                const isLast = index === STEPS.length - 1;

                return (
                  <div key={item.step} className="relative flex items-start gap-5 py-4">
                    {/* Vertical connecting line */}
                    {!isLast && (
                      <div className="absolute left-6 top-14 h-[calc(100%-1.5rem)] w-0.5 bg-brand-blue/30" />
                    )}

                    {/* Step Number Circle */}
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-3xl bg-brand-blue text-lg font-bold text-white shadow-md shadow-brand-blue/20">
                      {item.step}
                    </div>

                    {/* Step Content */}
                    <div className="border-b border-gray-100 pb-4 flex-1">
                      <h3 className="text-base font-semibold text-brand-navy">{item.title}</h3>
                      <p className="mt-1 text-xs text-brand-navy/60">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Right Column: Image */}
          <ScrollReveal delay={0.1} className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] shadow-xl">
              <Image
                src="/images/zoiko-rides-vehicels/image (3).png"
                alt="Driver completing vehicle verification"
                fill
                className="object-cover"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
