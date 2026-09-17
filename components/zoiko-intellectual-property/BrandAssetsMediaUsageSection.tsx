import { ScrollReveal } from "@/components/shared/ScrollReveal";

const assetCards = [
  {
    emoji: "🚗",
    title: "Primary Logo",
    description: "Full color logo with wordmark. Use on light backgrounds.",
    cta: "↓ Download PNG/SVG",
  },
  {
    emoji: "⭐",
    title: "Logo Mark",
    description: "Icon-only version for apps and favicons.",
    cta: "↓ Download PNG/SVG",
  },
  {
    emoji: "🎨",
    title: "Brand Guidelines",
    description: "Complete brand style guide and usage rules.",
    cta: "↓ Download PDF",
  },
  {
    emoji: "📦",
    title: "Media Kit",
    description: "Press kit with logos, screenshots, and descriptions.",
    cta: "↓ Download ZIP",
  },
];

const doItems = [
  "Do maintain minimum clear space around logo",
  "Do use approved color variants only",
  "Do credit Zoiko Rides in all media usage",
];

const dontItems = [
  "Don't modify, stretch, or distort the logo",
  "Don't use logo in misleading or inappropriate context",
  "Don't combine with competing brand logos",
];

export default function BrandAssetsMediaUsageSection() {
  return (
    <section className="w-full bg-white py-16 lg:hidden">
      <ScrollReveal className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-8 px-8">
        <div className="flex flex-col items-start gap-2 text-left">
          <span className="font-['Inter'] text-[13.6px] font-bold uppercase text-[#5b5ff5]">
            Section 6
          </span>
          <h2 className="font-['Inter'] text-[28.8px] font-extrabold leading-[34.56px] text-[#1a1a1a]">
            Brand Assets &amp; Media Usage
          </h2>
          <p className="max-w-[700px] pt-1 font-['Inter'] text-[17.6px] leading-[28.16px] text-[#666]">
            Download official brand assets, approved logo variants, and usage
            guidelines.
          </p>
        </div>

        <div className="flex w-full flex-col gap-8">
          {assetCards.map((card) => (
            <div
              key={card.title}
              className="w-full overflow-hidden rounded-lg border border-[#e8e8e8]"
            >
              <div
                className="flex items-center justify-center py-12"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%)",
                }}
              >
                <span className="text-[48px] leading-none">{card.emoji}</span>
              </div>
              <div className="flex flex-col items-start gap-2 p-6">
                <h3 className="font-['Inter'] text-[20.8px] font-bold text-[#1a1a1a]">
                  {card.title}
                </h3>
                <p className="font-['Inter'] text-[15.2px] leading-[24.32px] text-[#666]">
                  {card.description}
                </p>
                <span className="font-['Inter'] text-[15.2px] font-semibold text-[#5b5ff5]">
                  {card.cta}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="w-full rounded border-l-[3px] border-[#5b5ff5] bg-[#f9f9f9] px-6 py-8">
          <h3 className="pb-4 font-['Inter'] text-[17.6px] font-bold text-[#1a1a1a]">
            ✓ Usage Guidelines
          </h3>
          <ul className="flex flex-col gap-3 pl-5">
            {doItems.map((item) => (
              <li
                key={item}
                className="list-disc font-['Inter'] text-[15.2px] leading-[22px] text-[#1a1a1a]"
              >
                {item}
              </li>
            ))}
            {dontItems.map((item) => (
              <li
                key={item}
                className="list-disc font-['Inter'] text-[15.2px] leading-[22px] text-[#1a1a1a]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </ScrollReveal>
    </section>
  );
}
