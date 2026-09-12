import { ScrollReveal } from "@/components/shared/ScrollReveal";

const PAYOUT_STEPS = [
  {
    step: 1,
    title: "Payable Created",
    description: "Earnings from your trips are aggregated",
  },
  {
    step: 2,
    title: "Scheduled",
    description: "Payout is scheduled for processing",
  },
  {
    step: 3,
    title: "Processing",
    description: "Payment moves through the system",
  },
  {
    step: 4,
    title: "Paid",
    description: "Funds arrive in your account",
  },
  {
    step: 5,
    title: "Held or Review",
    description: "Some payouts may be held for review",
  },
];

export function HowPayoutsWorkSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <h2 className="text-3xl font-bold font-heading tracking-tight text-brand-navy sm:text-4xl">
            How payouts work
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base font-normal font-sans text-brand-navy/60">
            Understand the journey from your earnings to your bank account.
          </p>
        </ScrollReveal>

        <div className="relative mt-16">
          {/* Horizontal line across 5 steps on desktop */}
          <div className="absolute left-[10%] right-[10%] top-7 hidden h-0.5 bg-brand-blue lg:block" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {PAYOUT_STEPS.map((item, index) => (
              <ScrollReveal
                key={item.step}
                delay={index * 0.08}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step Circle */}
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#245DFF] shadow-[0_0_0_2px_#245DFF] text-white font-bold">

                  {item.step}
                </div>

                <h3 className="mt-5 text-base font-semibold font-heading text-brand-navy">{item.title}</h3>
                <p className="mt-2 text-xs font-normal font-sans leading-5 text-brand-navy/60">{item.description}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <div className="mt-14 rounded-2xl border border-blue-200 bg-[#F0F9FF] p-5 text-center">
          <p className="text-xs font-medium font-sans text-brand-blue">
            Payout timing and available payout methods depend on your market, participation model,
            and approved payout configuration.
          </p>
        </div>
      </div>
    </section>
  );
}
