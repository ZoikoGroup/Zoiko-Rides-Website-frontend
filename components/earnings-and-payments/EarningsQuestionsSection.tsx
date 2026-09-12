import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const QUESTIONS_ITEMS = [
  {
    title: "1. Missing Earnings",
    description: "If earnings don't appear, use authenticated support to investigate",
  },
  {
    title: "2. Trip Adjustments",
    description: "Request review of specific trips or adjustment details",
  },
  {
    title: "3. Payment Review",
    description: "All payment concerns go through a transparent review process",
  },
  {
    title: "4. Human Support",
    description: "Access to human support team for all earnings questions",
  },
];

export function EarningsQuestionsSection() {
  return (
    <section className="bg-black py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Image */}
          <ScrollReveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] shadow-2xl">
              <Image
                src="/images/earnings-and-payments/Background (12).png"
                alt="Earnings questions and review"
                fill
                className="object-cover"
              />
            </div>
          </ScrollReveal>

          {/* Right Column: Questions List */}
          <ScrollReveal delay={0.1} className="lg:col-span-6">
            <h2 className="text-xl font-bold font-heading tracking-tight text-white sm:text-4xl">
              Earnings Questions &amp; Fair Review
            </h2>

            <div className="mt-8 space-y-6">
              {QUESTIONS_ITEMS.map((item) => (
                <div key={item.title}>
                  <h3 className="text-base font-semibold font-heading text-white">{item.title}</h3>
                  <p className="mt-1 text-xs font-normal font-sans leading-relaxed text-white/70">{item.description}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
