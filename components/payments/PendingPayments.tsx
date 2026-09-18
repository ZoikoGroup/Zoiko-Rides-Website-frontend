import { ScrollReveal } from "@/components/shared/ScrollReveal";

type Step = {
  number: string;
  label: string;
  active?: boolean;
};

const steps: Step[] = [
  { number: "1", label: "Ride requested" },
  { number: "2", label: "Temporary authorization", active: true },
  { number: "3", label: "Ride completed" },
  { number: "4", label: "Final charge" },
  { number: "5", label: "Authorization released" },
];

export function PendingPayments() {
  return (
    <section
      id="pending-payments"
      className="relative w-full py-20 flex flex-col justify-start items-center bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{
        backgroundImage:
          "url('/images/where-we-ride-airports/Section - 05. PENDING PAYMENTS — DARK.png')",
      }}
    >
      <div className="w-full max-w-[1440px] px-6 sm:px-12 lg:px-36 flex flex-col justify-start items-center gap-11">
        <ScrollReveal className="w-full max-w-[780px] pt-[2.5px] pb-[0.01px] flex flex-col justify-start items-center gap-5 text-center">
          <p className="text-xs font-bold uppercase leading-5 tracking-wide text-indigo-300 font-['Inter']">
            Pending payments
          </p>
          <div className="w-full max-w-[740px] flex flex-col justify-start items-center gap-3">
            <div className="self-stretch pt-[1.29px] flex flex-col justify-start items-center">
              <h2 className="text-4xl font-bold leading-10 text-white font-['Space_Grotesk']">
                Why does my payment say &quot;pending&quot;?
              </h2>
            </div>
            <div className="self-stretch flex flex-col justify-start items-center">
              <p className="text-base font-normal leading-6 text-[#B7B9C8] font-['Inter']">
                A pending amount is often a temporary authorization used to verify
                your payment method <br className="hidden sm:inline" />— it may not be a completed charge.
              </p>
            </div>
          </div>
          <div className="pt-[5.19px] inline-flex justify-center items-start">
            <div className="px-3 py-1.5 bg-[#FFF7E8] rounded-[100px] flex justify-start items-center gap-1.5">
              <span className="size-1.5 rounded-sm bg-[#8A5A00]" />
              <span className="text-xs font-bold leading-5 text-[#8A5A00] font-['Inter']">
                PENDING
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <ScrollReveal
          delay={0.1}
          className="relative flex w-full max-w-[920px] flex-col items-center gap-8 sm:flex-row sm:justify-between"
        >
          {/* Connector line */}
          <div className="absolute left-[9.3%] right-[9.3%] top-[18px] hidden h-0.5 bg-white/20 sm:block" />

          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative z-10 flex w-44 flex-col items-center gap-3"
            >
              <div
                className={`flex size-9 items-center justify-center rounded-[19px] text-xs font-bold leading-5 text-white font-['Space_Grotesk'] ${
                  step.active
                    ? "bg-[#FF5E1A] outline outline-2 outline-offset-[-2px] outline-[#FF5E1A]"
                    : "bg-[#1C1E2B] outline outline-2 outline-offset-[-2px] outline-white/25"
                }`}
              >
                {step.number}
              </div>
              <span
                className={`max-w-32 text-center text-xs font-semibold leading-5 text-white font-['Inter'] ${
                  step.active ? "px-3.5" : "px-3"
                }`}
              >
                {step.label}
              </span>
              {index === 4 && <span className="sr-only">End of timeline</span>}
            </div>
          ))}
        </ScrollReveal>

        <ScrollReveal className="flex flex-col items-center">
          <a
            href="#faq"
            className="rounded-[100px] px-6 py-3.5 text-base font-semibold leading-6 text-white font-['Inter'] outline outline-1 outline-offset-[-1px] outline-white/30 transition-colors hover:bg-white/10"
          >
            Understand pending payment
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}