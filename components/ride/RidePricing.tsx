import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Eyebrow, Notice, PillButton, RoundedImage, SectionTitle } from "@/components/shared/SectionUI";

const points = [
  "Only actual eligible products are shown for your trip",
  "Currency and formatting follow your market's quote",
  "A quote can expire — you'll get a clear path to refresh it",
];

export default function RidePricing() {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <div className="mx-auto grid w-full max-w-[1160px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14 xl:px-0">
        <ScrollReveal className="flex flex-col items-start gap-5">
          <Eyebrow>How pricing works</Eyebrow>

          <div className="flex flex-col gap-3">
            <SectionTitle className="max-w-[470px]">
              Understanding your ride options and price
            </SectionTitle>
            <p className="font-['Inter'] text-base leading-6 text-[#4b505a]">
              Every option you see is a real product available for your trip —
              never a placeholder for something coming later. Your price comes
              from a current, signed quote, not an estimate on this page.
            </p>
          </div>

          <ul className="flex flex-col gap-3 pb-1 pt-2">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <Check className="mt-1 size-3.5 shrink-0 text-[#2457ff]" strokeWidth={2.4} />
                <span className="font-['Inter'] text-sm leading-6 text-[#4b505a]">
                  {point}
                </span>
              </li>
            ))}
          </ul>

          <Notice>
            An option can disappear on refresh if supply changes — we explain
            this honestly rather than showing something no longer available.
          </Notice>

          <PillButton href="/compare-ride-options" variant="outline">
            Compare ride options
          </PillButton>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <RoundedImage
            src="/images/ride/pricing-fleet.webp"
            alt="Zoiko Rides vehicles ready for confirmed rides"
            className="h-64 sm:h-80"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
