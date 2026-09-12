import Image from "next/image";
import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const STATEMENT_ITEMS = [
  "Trip reference numbers",
  "Earnings components breakdown",
  "Tips (when enabled in your market)",
  "Approved adjustments and corrections",
  "Payout reference information",
  "Currency and payment status",
];

export function StatementsSection() {
  return (
    <section className="bg-[#F7F8FC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Image */}
          <ScrollReveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] shadow-lg">
              <Image
                src="/images/earnings-and-payments/Background (11).png"
                alt="Statements and earnings records"
                fill
                className="object-cover"
              />
            </div>
          </ScrollReveal>

          {/* Right Column: Statement Details */}
          <ScrollReveal delay={0.1} className="lg:col-span-6">
            <h2 className="text-3xl font-bold font-heading tracking-tight text-brand-navy sm:text-4xl">
              Statements &amp; Earnings Records
            </h2>
            <p className="mt-2 text-base font-normal font-sans text-brand-navy/60">
              What&apos;s included in an earnings statement?
            </p>

            <div className="mt-8 divide-y divide-gray-200/80 rounded-2xl  p-4 sm:p-6 ">
              {STATEMENT_ITEMS.map((item) => (
                <div key={item} className="flex items-center gap-3.5 py-3 first:pt-1 last:pb-1">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white shadow-sm shadow-brand-blue/30">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </div>
                  <span className="text-sm font-medium font-sans text-brand-navy/60">{item}</span>
                </div>
              ))}
            </div>

            
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
