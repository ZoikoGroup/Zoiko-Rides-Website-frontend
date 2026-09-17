import Image from "next/image";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const cards = [
  {
    icon: "/images/where-we-ride-ride-locally/place-search-icon.png",
    emoji: "🔍",
    title: "Place search and pinning",
    description: (
      <>
        Our place search finds
        <br className="hidden lg:inline" /> addresses and landmarks.
        <br className="hidden lg:inline" /> You can move the pin to the exact
        spot where we should pick you up.
      </>
    ),
  },
  {
    icon: "/images/where-we-ride-ride-locally/pickup-notes-icon.png",
    emoji: "📝",
    title: "Pickup notes",
    description: (
      <>
        Tell your driver special
        <br className="hidden lg:inline" /> instructions like &quot;wait at
        the
        <br className="hidden lg:inline" /> north entrance&quot; to make
        <br className="hidden lg:inline" /> pickup smoother.
      </>
    ),
  },
  {
    icon: "/images/where-we-ride-ride-locally/jurisdiction-awareness-icon.png",
    emoji: "🛣️",
    title: "Jurisdiction awareness",
    description:
      "Some journeys cross service boundaries or include restricted areas. We'll let you know before you confirm.",
  },
  {
    icon: "/images/where-we-ride-ride-locally/airport-rules-icon.png",
    emoji: "✈️",
    title: "Airport special rules",
    description:
      "Airport trips follow separate pickup/dropoff rules. See our Airports guide for complete details.",
  },
];

export default function PickupDestinationGuidanceSection() {
  return (
    <section className="order-5 w-full bg-white py-16 lg:order-4 lg:bg-[#111827] lg:py-[84px]">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-8 px-6 sm:px-10 lg:gap-8 lg:px-[140px]">
        <h2 className="w-full text-left font-['Space_Grotesk'] text-[28px] font-bold leading-[38px] text-[#1f2937] lg:text-center lg:text-[40px] lg:leading-[64px] lg:text-white">
          Pickup, destination &amp; special areas
        </h2>

        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <div
              key={card.title}
              className="relative flex flex-col gap-7 overflow-hidden rounded-2xl border border-[#e5e7eb] bg-gradient-to-br from-white to-[#f3f4f6] p-8 lg:border-white/20 lg:from-white/[0.15] lg:to-[#f3f4f6]/[0.15]"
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
              <div className="flex flex-col gap-3">
                <h3 className="font-['Space_Grotesk'] text-[17.6px] font-bold leading-[28.16px] text-[#1f2937] lg:text-white">
                  {card.title}
                </h3>
                <p className="font-['Inter'] text-[15.2px] leading-[24.32px] text-[#6b7280] lg:text-[#fbfcff]">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
