import { ScrollReveal } from "@/components/shared/ScrollReveal";

const cards = [
  {
    emoji: "🗺️",
    title: "Google Maps",
    description:
      "Real-time navigation and location data. Licensed for commercial ride-sharing.",
    cta: "View License →",
  },
  {
    emoji: "🔤",
    title: "Inter Typography",
    description:
      "Open-source font family by Rasmus Andersson. Licensed under OFL.",
    cta: "View License →",
  },
  {
    emoji: "📷",
    title: "Stock Imagery",
    description:
      "High-quality photos from Unsplash, Pexels, and proprietary collections.",
    cta: "View Credits →",
  },
  {
    emoji: "🎯",
    title: "Icons & Graphics",
    description:
      "Custom icons and graphics designed for Zoiko Rides platform.",
    cta: "View Assets →",
  },
];

export default function MapsFontsMediaAttributionSection() {
  return (
    <section className="w-full bg-white py-16 lg:hidden">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-8 px-8">
        <div className="flex flex-col items-start gap-2 text-left">
          <span className="font-['Inter'] text-[13.6px] font-bold uppercase text-[#5b5ff5]">
            Section 5
          </span>
          <h2 className="font-['Inter'] text-[28.8px] font-extrabold leading-[34.56px] text-[#1a1a1a]">
            Maps, Fonts &amp;
            <br />
            Media Attribution
          </h2>
          <p className="max-w-[700px] pt-1 font-['Inter'] text-[17.6px] leading-[28.16px] text-[#666]">
            Partner logos, licensed datasets, fonts, and imagery credits.
          </p>
        </div>
        <div className="flex w-full flex-col gap-8">
          {cards.map((card) => (
            <div
              key={card.title}
              className="w-full overflow-hidden rounded-lg border border-[#e8e8e8]"
            >
              <div
                className="flex items-center justify-center py-12"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #5b5ff5 0%, #7c7eff 100%)",
                }}
              >
                <span className="text-[40px] leading-none">{card.emoji}</span>
              </div>
              <div className="flex flex-col items-start gap-2 p-6">
                <h3 className="font-['Inter'] text-[17.6px] font-bold text-[#1a1a1a]">
                  {card.title}
                </h3>
                <p className="font-['Inter'] text-[14.4px] leading-[23px] text-[#666]">
                  {card.description}
                </p>
                <span className="font-['Inter'] text-[14.4px] font-semibold text-[#5b5ff5]">
                  {card.cta}
                </span>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
