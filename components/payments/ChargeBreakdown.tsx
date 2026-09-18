import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Info } from "lucide-react";

type ChargeCard = {
  tier: string;
  fare: string;
  service: string;
  other: string;
  total: string;
  image: string;
};

const cards: ChargeCard[] = [
  {
    tier: "Standard",
    fare: "$14.20",
    service: "$1.80",
    other: "$0.90",
    total: "$16.90",
    image: "/images/where-we-ride-airports/Standard sedan vehicle.png",
  },
  {
    tier: "Comfort",
    fare: "$17.60",
    service: "$2.00",
    other: "$0.90",
    total: "$20.50",
    image: "/images/where-we-ride-airports/Comfort vehicle with extra legroom.png",
  },
  {
    tier: "XL",
    fare: "$22.20",
    service: "$2.10",
    other: "$0.90",
    total: "$25.20",
    image: "/images/where-we-ride-airports/XL SUV with extra room.png",
  },
  {
    tier: "Premium",
    fare: "$29.50",
    service: "$2.50",
    other: "$0.90",
    total: "$32.90",
    image: "/images/where-we-ride-airports/Premium higher-end vehicle.png",
  },
  {
    tier: "Accessibility",
    fare: "$18.90",
    service: "$1.80",
    other: "$0.90",
    total: "$21.60",
    image: "/images/where-we-ride-airports/Wheelchair-accessible vehicle.png",
  },
];

export function ChargeBreakdown() {
  return (
    <section
      id="charge-breakdown"
      className="w-full bg-white py-20 px-6 md:px-12 xl:px-0"
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col items-center gap-10">
        <ScrollReveal className="flex w-full max-w-[760px] flex-col items-center gap-3.5 pt-[2.5px] text-center">
          <p className="text-xs font-bold uppercase leading-5 tracking-wide text-blue-600 font-['Inter']">
            Charge Breakdown
          </p>
          <h2 className="text-4xl font-bold leading-10 text-zinc-900 font-['Space_Grotesk'] sm:text-5xl">
            Understand your ride charge
          </h2>
          <p className="pt-0.5 text-base font-normal leading-6 text-gray-600 font-['Inter']">
            Every ride is different, but the way we calculate the price stays the same —<br />
            transparent, fair, and simple. Here&apos;s an example of how charges typically look across<br />
            our ride options.
          </p>
        </ScrollReveal>

        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, index) => (
            <ScrollReveal key={card.tier} delay={index * 0.08}>
              <div className="relative flex h-[390px] w-full flex-col overflow-hidden rounded-[20px] bg-white shadow-[0px_24px_48px_-32px_rgba(18,19,28,0.16)] outline outline-1 outline-offset-[-1px] outline-stone-200">
                {/* Image + tier badge */}
                <div className="relative h-44 w-full shrink-0 overflow-hidden bg-stone-100">
                  <img
                    src={card.image}
                    alt={`${card.tier} ride option`}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-[100px] bg-white/95 px-3.5 py-1.5 text-xs font-bold uppercase leading-4 tracking-tight text-blue-800 font-['Inter'] backdrop-blur-[2px]">
                    {card.tier}
                  </span>
                </div>

                {/* Breakdown */}
                <div className="flex flex-1 flex-col justify-between px-6 pt-5 pb-5">
                  <div className="flex flex-col gap-3.5">
                    <h3 className="text-base font-bold leading-7 text-zinc-900 font-['Space_Grotesk']">
                      Riverside Mall → Downtown
                    </h3>
                    <div className="flex flex-col gap-2.5">
                      <div className="flex items-start justify-between">
                        <span className="text-sm font-normal leading-5 text-gray-600 font-['Inter']">
                          Ride fare
                        </span>
                        <span className="text-sm font-medium leading-5 text-zinc-900 font-['JetBrains_Mono'] font-mono">
                          {card.fare}
                        </span>
                      </div>
                      <div className="flex items-start justify-between">
                        <span className="text-sm font-normal leading-5 text-gray-600 font-['Inter']">
                          Service fee
                        </span>
                        <span className="text-sm font-medium leading-5 text-zinc-900 font-['JetBrains_Mono'] font-mono">
                          {card.service}
                        </span>
                      </div>
                      <div className="flex items-start justify-between">
                        <span className="text-sm font-normal leading-5 text-gray-600 font-['Inter']">
                          Other applicable fee
                        </span>
                        <span className="text-sm font-medium leading-5 text-zinc-900 font-['JetBrains_Mono'] font-mono">
                          {card.other}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-stone-200 pt-3.5">
                    <span className="text-base font-bold leading-6 text-zinc-900 font-['Inter']">
                      Total
                    </span>
                    <span className="text-lg font-bold leading-7 text-blue-600 font-['JetBrains_Mono'] font-mono">
                      {card.total}
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="flex w-full max-w-[844px] items-center justify-center gap-2 rounded-2xl bg-zinc-200 px-6 py-3.5 text-center">
          <Info className="size-4 shrink-0 text-gray-600" />
          <p className="text-base font-medium leading-5 text-gray-600 font-['Inter']">
            Final charges can differ from the initial estimate — for example, if
            your route or ride time changed.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
