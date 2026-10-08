import { ScrollReveal } from "@/components/shared/ScrollReveal";

const cards = [
  {
    number: 1,
    emoji: "🚗",
    title: "Primary Logo",
    description:
      "Official Zoiko Rides logo for primary brand representation. Use on light backgrounds.",
  },
  {
    number: 2,
    emoji: "⭐",
    title: "Logo Mark",
    description:
      "Simplified icon version for app icons, favicons, and small space applications.",
  },
  {
    number: 3,
    emoji: "🎨",
    title: "Brand Name",
    description:
      "Official \"Zoiko Rides\" wordmark with proper spacing and color specifications.",
  },
  {
    number: 4,
    emoji: "⚖️",
    title: "Trademark Status",
    description:
      "Zoiko Rides™ is a registered trademark. All usage must comply with guidelines.",
  },
];

export default function BrandIdentifiersTrademarksSection() {
  return (
    <section id="brand-notices" className="w-full bg-white py-16 lg:py-[70px] scroll-mt-20">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-8 px-6 sm:px-10 lg:px-[140px]">
        {/* Mobile heading (lg:hidden) */}
        <div className="flex w-full flex-col items-start gap-2 text-left lg:hidden">
          <span className="font-['Inter'] text-[13.6px] font-bold uppercase text-[#5b5ff5]">
            Section 1
          </span>
          <h2 className="font-['Inter'] text-[28.8px] font-extrabold leading-[34.56px] text-[#1a1a1a]">
            Brand Identifiers
            <br />
            &amp; Trademarks
          </h2>
          <p className="max-w-[700px] pt-1 font-['Inter'] text-base leading-[25.6px] text-[#666]">
            Our brand identity is carefully crafted. Learn about proper logo
            usage, trademark status, and brand guidelines.
          </p>
        </div>

        {/* Desktop heading (hidden below lg) */}
        <div className="hidden flex-col items-center gap-2 text-center lg:flex">
          <h2 className="font-['Space_Grotesk'] text-[28px] font-bold leading-[34px] text-[#1a1a1a] lg:text-[40px] lg:leading-[48px]">
            Brand Identifiers &amp; Trademarks
          </h2>
          <p className="max-w-[700px] font-['Inter'] text-base leading-[25.6px] text-[#666] lg:text-[17.6px] lg:leading-[28.16px]">
            Our brand identity is carefully crafted. Learn about proper logo
            usage, trademark status, and brand guidelines.
          </p>
        </div>

        {/* Mobile cards (lg:hidden) */}
        <div className="flex w-full flex-col gap-8 lg:hidden">
          {cards.map((card) => (
            <div
              key={card.title}
              className="flex flex-col items-center gap-2 rounded-lg border border-[#e8e8e8] bg-white px-8 py-8 text-center"
            >
              <span className="text-[48px] leading-none">{card.emoji}</span>
              <h3 className="pt-2 font-['Inter'] text-[20.8px] font-bold text-[#1a1a1a]">
                {card.title}
              </h3>
              <p className="font-['Inter'] text-[15.2px] leading-[24.32px] text-[#666]">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Desktop cards (hidden below lg) */}
        <div className="hidden w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid lg:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.title}
              className="flex flex-col items-center gap-2 rounded-lg border border-[#e8e8e8] bg-white px-8 py-8 text-center"
            >
              <div
                className="flex h-[53px] w-[76px] items-center justify-center rounded-lg"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, #2457ff 0%, #111827 181%)",
                }}
              >
                <span className="font-['Inter'] text-xl font-bold text-white">
                  {card.number}
                </span>
              </div>
              <h3 className="pt-2 font-['Space_Grotesk'] text-[20.8px] font-bold text-[#1a1a1a]">
                {card.title}
              </h3>
              <p className="font-['Inter'] text-[15.2px] leading-[24.32px] text-[#666]">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
