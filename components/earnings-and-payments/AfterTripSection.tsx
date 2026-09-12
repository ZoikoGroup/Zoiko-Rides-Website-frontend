import Image from "next/image";
import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const AFTER_STEPS = [
  {
    title: "Trip Completed",
    description: "The trip is recorded in your driving history",
  },
  {
    title: "Fare Finalized",
    description: "Final earnings amount is calculated based on actual trip details",
  },
  {
    title: "Adjustments Recorded",
    description: "Any applicable adjustments or corrections are recorded separately",
  },
  {
    title: "Trip History Preserved",
    description: "Complete trip details remain in your earnings history",
  },
];

export function AfterTripSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Checklist */}
          <ScrollReveal className="lg:col-span-6">
            <h2 className="text-3xl font-bold font-heading tracking-tight text-brand-navy sm:text-4xl">
              What happens after every trip
            </h2>

            <div className="mt-8 space-y-4">
              {AFTER_STEPS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-gray-200/80 bg-[#F7F8FC] p-4.5 transition-colors hover:border-brand-blue/30 hover:bg-white"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-blue text-white shadow-sm shadow-brand-blue/30">
                    <Check className="h-4 w-4 stroke-[3]" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold font-heading text-brand-navy">{item.title}</h3>
                    <p className="mt-0.5 text-xs font-normal font-sans text-brand-navy/60">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-blue-200 bg-[#F0F9FF] p-4">
              <p className="text-xs font-normal font-sans leading-relaxed text-brand-blue">
                Trip history is preserved. Approved corrections create adjustment records rather
                than replacing previous history.
              </p>
            </div>
          </ScrollReveal>

          {/* Right Column: Image */}
          <ScrollReveal delay={0.1} className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] shadow-lg">
              <Image
                src="/images/earnings-and-payments/Background (10).png"
                alt="What happens after every trip"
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
