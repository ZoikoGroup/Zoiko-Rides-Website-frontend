import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const cards = [
  {
    icon: "/images/where-we-ride-ride-locally/ride-now-icon.png",
    emoji: "⚡",
    title: "Ride now (on-demand)",
    description:
      "Request an immediate ride and we'll search for available drivers in your area. Available wherever our service is active.",
  },
  {
    icon: "/images/where-we-ride-ride-locally/schedule-ride-icon.png",
    emoji: "⏰",
    title: "Schedule a ride",
    description: (
      <>
        Plan ahead and schedule a ride for a specific time. Scheduling is
        <br className="hidden lg:inline" /> available in select areas and
        markets—the app will show you the option when available.
      </>
    ),
  },
];

export default function RideNowVsScheduleSection() {
  return (
    <section className="order-4 w-full bg-[#f3f4f6] py-16 lg:order-3 lg:bg-[#fbfcff] lg:py-[84px]">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-8 px-6 sm:px-10 lg:gap-8 lg:px-[140px]">
        <h2 className="w-full text-left font-['Space_Grotesk'] text-[28px] font-bold leading-[38px] text-[#1f2937] lg:text-center lg:text-[40px] lg:leading-[64px]">
          Ride now or schedule ahead
        </h2>

        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-2">
          {cards.map((card) => (
            <div
              key={card.title}
              className="relative overflow-hidden rounded-2xl border border-[#e5e7eb] bg-gradient-to-br from-white to-[#f3f4f6] p-8"
            >
              <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[rgba(37,99,235,0)] via-[#2563eb] to-[rgba(255,107,53,0)]" />
              <div className="flex size-11 items-center justify-center rounded-xl border border-[#2563eb]/20 bg-gradient-to-br from-[#2563eb]/15 to-[#2563eb]/5">
                <span className="text-2xl leading-none lg:hidden" aria-hidden>
                  {card.emoji}
                </span>
                <Image
                  src={card.icon}
                  alt=""
                  width={24}
                  height={24}
                  unoptimized
                  className="hidden lg:block"
                />
              </div>
              <h3 className="pt-4 font-['Space_Grotesk'] text-[17.6px] font-semibold leading-[28.16px] text-[#1f2937]">
                {card.title}
              </h3>
              <p className="pt-2 font-['Inter'] text-[15.2px] leading-[24.32px] text-[#6b7280]">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
