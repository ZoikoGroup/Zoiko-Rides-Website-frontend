import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Chip, Eyebrow, PillButton, RoundedImage, SectionTitle } from "@/components/shared/SectionUI";

const chips = ["Timezone-safe", "Market-gated", "Capacity-assured where supported"];

export default function RideSchedule() {
  return (
    <section className="w-full bg-stone-100 py-16 sm:py-20">
      <div className="mx-auto grid w-full max-w-[1160px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14 xl:px-0">
        <ScrollReveal className="order-2 lg:order-1">
          <RoundedImage
            src="/images/ride/schedule-ride.webp"
            alt="Two riders planning a trip on a phone"
            className="h-64 sm:h-80"
          />
        </ScrollReveal>

        <ScrollReveal delay={0.15} className="order-1 flex flex-col items-start gap-5 lg:order-2">
          <Eyebrow>Where available</Eyebrow>

          <div className="flex flex-col gap-3">
            <SectionTitle>Plan ahead with Schedule a ride</SectionTitle>
            <p className="font-['Inter'] text-base leading-6 text-[#4b505a]">
              Where your market supports it, you can reserve a ride ahead of
              time instead of requesting one right now.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {chips.map((chip) => (
              <Chip key={chip}>{chip}</Chip>
            ))}
          </div>

          <p className="pb-1.5 pt-1 font-['Inter'] text-xs leading-5 text-[#6b6f78]">
            &quot;Guaranteed&quot; language only applies where a real contractual
            remedy exists.
          </p>

          <PillButton href="/schedule-ride" variant="outline">
            Schedule a ride
          </PillButton>
        </ScrollReveal>
      </div>
    </section>
  );
}
