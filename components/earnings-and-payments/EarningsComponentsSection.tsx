import { ScrollReveal } from "@/components/shared/ScrollReveal";

const MAKEUP_COMPONENTS = [
  {
    title: "Base Earnings",
    description: "Base trip compensation calculated according to market rules",
    badge: "Market dependent",
  },
  {
    title: "Trip Time & Distance",
    description: "Components based on how long the trip takes and how far you drive",
    badge: "Market dependent",
  },
  {
    title: "Waiting Compensation",
    description: "Compensation for waiting time when conditions are met",
    badge: "Conditional",
  },
  {
    title: "Promotions & Incentives",
    description: "Additional earnings available through promotions",
    badge: "Market dependent",
  },
  {
    title: "Tips & Gratuities",
    description: "Tips added by passengers when available in your market",
    badge: "Market dependent",
  },
  {
    title: "Adjustments & Corrections",
    description: "Approved adjustments and corrections to trip earnings",
    badge: "Conditional",
  },
];

export function EarningsComponentsSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold font-heading tracking-tight text-brand-navy sm:text-4xl">
            What can make up earnings
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base font-normal font-sans text-brand-navy/60">
            These are the main components that can contribute to your total earnings across trips.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MAKEUP_COMPONENTS.map((item, index) => (
            <ScrollReveal
              key={item.title}
              delay={index * 0.07}
              className="flex flex-col items-center justify-between rounded-3xl border border-gray-200/80 bg-[#F7F8FC] p-7 text-center transition-all duration-200 hover:-translate-y-1 hover:border-brand-blue/30 hover:bg-white hover:shadow-lg hover:shadow-brand-blue/5"
            >
              <div>
                <h3 className="text-base sm:text-lg font-semibold font-heading text-brand-navy">{item.title}</h3>
                <p className="mt-2 text-xs font-normal font-sans leading-5 text-brand-navy/60">{item.description}</p>
              </div>

              <div className="mt-6">
              <span className="inline-block rounded-xl border border-[#E1AD01] bg-[#FEEAA1] px-3 py-1.5 text-xs font-semibold font-sans uppercase tracking-wider text-[#FF9F1C]">
                  {item.badge}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
