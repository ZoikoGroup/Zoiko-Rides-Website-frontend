import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STEPS = [
  {
    step: 1,
    title: "Trip Preview",
    description: "Pickup location, destination rules, and trip information shown",
  },
  {
    step: 2,
    title: "Earnings Basis",
    description: "Estimated earnings basis according to local market rules",
  },
  {
    step: 3,
    title: "Accept or Decline",
    description: "You choose to accept or decline based on available information",
  },
];

export function BeforeAcceptingSection() {
  return (
    <section className="bg-[#F7F8FC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold font-heading tracking-tight text-brand-navy sm:text-4xl">
            What you&apos;ll know before accepting a trip
          </h2>
        </ScrollReveal>

        <div className="relative mt-16">
          {/* Horizontal line across steps on desktop */}
          <div className="absolute left-[15%] right-[15%] top-7 hidden h-0.5 bg-brand-blue md:block" />

          <div className="grid gap-10 md:grid-cols-3">
            {STEPS.map((item, index) => (
              <ScrollReveal
                key={item.step}
                delay={index * 0.1}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step Circle */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#245DFF] shadow-[0_0_0_2px_#245DFF] text-white font-bold">
                  {item.step}
                </div>

                <h3 className="mt-5 text-base font-semibold font-heading text-brand-navy">{item.title}</h3>
                <p className="mt-2 max-w-xs text-xs font-normal font-sans leading-5 text-brand-navy/60">{item.description}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
