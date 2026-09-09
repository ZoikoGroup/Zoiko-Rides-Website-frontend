import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const COMPONENTS = [
  {
    title: "Base Compensation",
    description: "Base amount per trip calculated according to market rules",
  },
  {
    title: "Time & Distance Components",
    description: "Additional earnings based on trip duration and distance driven",
  },
  {
    title: "Waiting Time Eligibility",
    description: "Compensation for waiting time when conditions are met",
  },
  {
    title: "Scheduled & Accessibility Earnings",
    description: "Special earnings for scheduled rides and accessibility services",
  },
  {
    title: "Cancellation & No-Show Compensation",
    description: "Compensation eligibility for cancellations and no-shows",
  },
  {
    title: "Incentives When Available",
    description: "Additional opportunities through promotions and incentives",
  },
];

export function HowEarningsCalculatedSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Image */}
          <ScrollReveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] shadow-lg">
              <Image
                src="/images/earnings-and-payments/image (1).png"
                alt="How earnings are calculated"
                fill
                className="object-cover"
              />
            </div>
          </ScrollReveal>

          {/* Right Column: Earnings Components List */}
          <ScrollReveal delay={0.1} className="lg:col-span-6">
            <h2 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
              How earnings are calculated
            </h2>

            <div className="mt-8 space-y-3.5">
              {COMPONENTS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-gray-200/80 bg-[#F7F8FC] p-4.5 transition-colors hover:border-brand-blue/30 hover:bg-white"
                >
                  <h3 className="text-base font-semibold text-brand-navy">{item.title}</h3>
                  <p className="mt-0.5 text-xs leading-5 text-brand-navy/60">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-gray-100 pt-4">
              <p className="text-xs italic text-brand-navy/60">
                Displayed components depend on your market and product type.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
